<?php
/**
 * Title: Language switcher
 * Slug: propvision-rem/language-switcher
 * Categories: content
 * Description: Print the language switcher
 * Inserter: false
 *
 * @package iconate
 * @subpackage Prop_Vision_rem
 */
?>

<!-- wp:wpml/language-switcher {"layoutMode":"list","languageNameType":"code","showFlag":false,"dimensionLanguageSpacingActive":true} -->
<div role="navigation" aria-label="<?php echo __( 'Language switcher', 'propvision-rem' ); ?>" id="" class="wpml-language-switcher-block is-layout-flex is-responsive has-child-selected wp-block-navigation">
    <div class="wp-block wp-block-navigation-item has-link has-child wp-block-navigation-submenu">
        <div id="" class="">
            <ul class="horizontal-list  hasSpacing isHorizontal" style="--language-spacing:16px;flex-wrap:nowrap" aria-label="<?php echo __( 'Available languages', 'propvision-rem' ); ?>" data-is-drop-zone="true">
                <li class="wp-block-navigation-item " data-wpml="current-language-item">
                    <div aria-current="page">
                        <span data-wpml="label" data-wpml-label-type="code" class="wp-block-navigation-item__label ">code</span>
                    </div>
                </li>
                <li class="wp-block-navigation-item " data-wpml="language-item">
                    <div>
                        <a class="wp-block-navigation-item__content" data-wpml="link" href="#" aria-label="<?php echo __( 'Change to', 'propvision-rem' ); ?> secondary-code">
                            <span data-wpml="label" data-wpml-label-type="code" class="wp-block-navigation-item__label ">secondary-code</span>
                        </a>
                    </div>
                </li>
            </ul>
        </div>
    </div>
</div>
<!-- /wp:wpml/language-switcher -->