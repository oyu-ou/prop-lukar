import { registerBlockType } from '@wordpress/blocks';
import {
    useBlockProps,
    MediaUpload,
    MediaUploadCheck,
    InspectorControls,
    RichText,
    URLInput,
} from '@wordpress/block-editor';
import {
    PanelBody,
    Button,
    ToggleControl,
    TextControl,
    Placeholder,
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import metadata from '../block.json';
import './editor.css';

/** Reusable image picker component */
const ImagePicker = ( { label, value, onChange } ) => (
    <MediaUploadCheck>
        <div className="pcta-editor-image-picker">
            <p className="pcta-editor-label">{ label }</p>
            <MediaUpload
                onSelect={ ( media ) => onChange( { id: media.id, url: media.url, alt: media.alt } ) }
                allowedTypes={ [ 'image' ] }
                value={ value?.id }
                render={ ( { open } ) => (
                    <div className="pcta-editor-img-slot" onClick={ open }
                         role="button" tabIndex={ 0 }
                         onKeyDown={ ( e ) => e.key === 'Enter' && open() }>
                        { value?.url ? (
                            <img src={ value.url } alt={ value.alt || '' } />
                        ) : (
                            <Placeholder icon="format-image"
                                         label={ __( 'Bild wählen', 'product-cta-block' ) }
                                         instructions={ __( 'Klicken zum Auswählen oder Hochladen', 'product-cta-block' ) }
                            />
                        ) }
                        <div className="pcta-editor-img-actions">
                            <Button variant="secondary"
                                    onClick={ ( e ) => { e.stopPropagation(); open(); } }>
                                { value?.url
                                    ? __( 'Tauschen', 'product-cta-block' )
                                    : __( 'Wählen', 'product-cta-block' ) }
                            </Button>
                            { value?.url && (
                                <Button variant="tertiary" isDestructive
                                        onClick={ ( e ) => { e.stopPropagation(); onChange( {} ); } }>
                                    { __( 'Entfernen', 'product-cta-block' ) }
                                </Button>
                            ) }
                        </div>
                    </div>
                ) }
            />
        </div>
    </MediaUploadCheck>
);

registerBlockType( metadata.name, {

    edit( { attributes, setAttributes } ) {
        const {
            image1, image2, image3,
            contentImage, contentText,
            buttonText, buttonUrl, buttonNewTab,
        } = attributes;

        const blockProps = useBlockProps( { className: 'pcta-editor-wrap' } );

        return (
            <>
                {/* ── Sidebar ── */}
                <InspectorControls>
                    <PanelBody title={ __( 'Button-Einstellungen', 'product-cta-block' ) } initialOpen>
                        <TextControl
                            label={ __( 'Button-Text', 'product-cta-block' ) }
                            value={ buttonText }
                            onChange={ ( v ) => setAttributes( { buttonText: v } ) }
                        />
                        <div className="pcta-url-wrap">
                            <p className="components-base-control__label">
                                { __( 'Ziel-URL', 'product-cta-block' ) }
                            </p>
                            <URLInput
                                value={ buttonUrl }
                                onChange={ ( v ) => setAttributes( { buttonUrl: v } ) }
                            />
                        </div>
                        <ToggleControl
                            label={ __( 'In neuem Tab öffnen', 'product-cta-block' ) }
                            checked={ buttonNewTab }
                            onChange={ ( v ) => setAttributes( { buttonNewTab: v } ) }
                        />
                    </PanelBody>
                </InspectorControls>

                {/* ── Editor-Canvas ── */}
                <div { ...blockProps }>

                    {/* Triangular arrangement of the three images */}
                    <div className="pcta-editor-triangle">

                        {/* Top row: Image 1 + Image 2 */}
                        <div className="pcta-editor-row pcta-editor-row--top">
                            <ImagePicker label={ __( 'Bild oben links', 'product-cta-block' ) }
                                         value={ image1 }
                                         onChange={ ( v ) => setAttributes( { image1: v } ) } />
                            <ImagePicker label={ __( 'Bild oben rechts', 'product-cta-block' ) }
                                         value={ image2 }
                                         onChange={ ( v ) => setAttributes( { image2: v } ) } />
                        </div>

                        {/* Middle content area */}
                        <div className="pcta-editor-inner-content">
                            <p className="pcta-editor-inner-label">
                                { __( '↕ Mittig erscheinender Content', 'product-cta-block' ) }
                            </p>
                            <ImagePicker label={ __( 'Content-Bild', 'product-cta-block' ) }
                                         value={ contentImage }
                                         onChange={ ( v ) => setAttributes( { contentImage: v } ) } />
                            <RichText
                                tagName="div"
                                className="pcta-editor-content-text"
                                placeholder={ __( 'Content-Text eingeben …', 'product-cta-block' ) }
                                value={ contentText }
                                onChange={ ( v ) => setAttributes( { contentText: v } ) }
                                allowedFormats={ [ 'core/bold', 'core/italic', 'core/link' ] }
                            />
                        </div>

                        {/* Bottom center: Image 3 */}
                        <div className="pcta-editor-row pcta-editor-row--bottom">
                            <ImagePicker label={ __( 'Bild unten mittig', 'product-cta-block' ) }
                                         value={ image3 }
                                         onChange={ ( v ) => setAttributes( { image3: v } ) } />
                        </div>

                    </div>{/* .pcta-editor-triangle */}

                    {/* Button preview */}
                    <div className="pcta-editor-button-wrap">
                        <span className="pcta-editor-button">
                            { buttonText || __( 'Mehr erfahren', 'product-cta-block' ) }
                        </span>
                        { buttonUrl && (
                            <span className="pcta-editor-button-url">
                                🔗 { buttonUrl }
                                { buttonNewTab && ' (neuer Tab)' }
                            </span>
                        ) }
                    </div>

                </div>{/* blockProps */}
            </>
        );
    },

    // PHP handles front-end rendering
    save: () => null,
} );