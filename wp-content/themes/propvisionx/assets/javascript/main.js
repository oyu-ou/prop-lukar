// Add event listener for content loaded
document.addEventListener('DOMContentLoaded', () => {

    // group 1 – together
    document.querySelectorAll('header .logo, .wpml-language-switcher-block, .hero-title')
        .forEach(el => el.classList.add('show'));

    // group 2 – stagger
    document.querySelectorAll('nav .wp-block-navigation-item__content')
        .forEach((el, i) => {
            setTimeout(() => {
                el.classList.add('show');
            }, i * 200);
        });

    // custom video control
    document.querySelectorAll('.video-section').forEach((videoSection) => {
        // Get video
        const video = videoSection.querySelector('video');
        const playOverlay = videoSection.querySelector('.video__control--overlay');

        const playButton       = videoSection.querySelector('button[data-video-action="play"]');
        const volumeUpButton   = videoSection.querySelector('button[data-video-action="volume-up"]');
        const volumeDownButton = videoSection.querySelector('button[data-video-action="volume-down"]');
        const volumeMuteButton = videoSection.querySelector('button[data-video-action="volume-mute"]');
        const fullscreenButton = videoSection.querySelector('button[data-video-action="fullscreen"]');

        // Identify iOS
        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
            || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

        // Identify touch device
        const isTouch = navigator.maxTouchPoints > 0;

        let hideTimer = null;

        if (video) {
            // Register play video event
            playButton?.addEventListener('click', togglePlay);
            video.addEventListener('click', togglePlay);

            // Add control panel on pause state
            video.addEventListener('pause', () => {
                clearTimeout(hideTimer);
                section.classList.add('controls-visible');
            });

            // Shod control panel temporary on play
            video.addEventListener('play', () => {
                showControlsTemporarily();
            });

            // Register louder video event
            volumeUpButton?.addEventListener('click', () => {
                if (isIOS) {
                    volumeUpButton.querySelector('span').innerText = volumeUpButton.dataset.hint
                    setTimeout(() => {
                        volumeUpButton.querySelector('span').innerText = '';
                    }, 2000);

                    return;
                }

                if (video.volume <= 0.8) {
                    video.volume += 0.2;
                }
                toggleMute();
            });

            // Register quieter video event
            volumeDownButton?.addEventListener('click', () => {
                if (isIOS) {
                    volumeDownButton.querySelector('span').innerText = volumeDownButton.dataset.hint
                    setTimeout(() => {
                        volumeDownButton.querySelector('span').innerText = '';
                    }, 2000);

                    return;
                }

                if (video.volume >= 0.2 ) {
                    video.volume -= 0.2;
                }
                toggleMute();
            });

            // Register mute video event
            volumeMuteButton?.addEventListener('click', () => {
                toggleMute(true);
            });

            // Register fullscreen video event
            fullscreenButton?.addEventListener('click', () => {
                if (!document.fullscreenElement && !document.webkitFullscreenElement) {
                    const req = videoSection.requestFullscreen || videoSection.webkitRequestFullscreen;
                    if (req) {
                        req.call(videoSection);
                        fullscreenButton.ariaPressed = true;
                    }
                } else {
                    const exit = document.exitFullscreen || document.webkitExitFullscreen;
                    if (exit) {
                        exit.call(document);
                        fullscreenButton.ariaPressed = false;
                    }
                }
            });

            if (isTouch) {
                videoSection.addEventListener('touchend', (e) => {
                    // Touch in button shows control panel
                    const isButton = e.target.closest('button');
                    if (isButton) {
                        showControlsTemporarily();
                        return;
                    }

                    // Touch on video toggle control panel
                    if (videoSection.classList.contains('controls-visible')) {
                        clearTimeout(hideTimer);
                        videoSection.classList.remove('controls-visible');
                    } else {
                        showControlsTemporarily();
                    }
                });
            } else {
                videoSection.addEventListener('mousemove', showControlsTemporarily);

                // Maus verlässt den Player → sofort ausblenden
                videoSection.addEventListener('mouseleave', () => {
                    clearTimeout(hideTimer);
                    if (!video.paused) {
                        videoSection.classList.remove('controls-visible');
                    }
                });
            }
        }

        function togglePlay() {
            if (video.paused) {
                video.play();
                playOverlay.style.visibility = 'hidden';
                videoSection.classList.add('playing');
            } else {
                video.pause();
                playOverlay.style.visibility = 'visible';
                videoSection.classList.remove('playing');
            }
            if (isTouch) showControlsTemporarily();
        }

        function toggleMute(force = false) {
            if (force) {
                video.muted = !video.muted;
                volumeMuteButton.ariaPressed = video.muted;
                return;
            }

            video.muted = video.volume === 0;
            volumeMuteButton.ariaPressed = video.muted;
        }

        function showControlsTemporarily() {
            videoSection.classList.add('controls-visible');

            // Reset old timer
            clearTimeout(hideTimer);

            // Hide only if video not paused
            if (!video.paused) {
                hideTimer = setTimeout(() => {
                    videoSection.classList.remove('controls-visible');
                }, 3000);
            }
        }
    })
});