import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, InnerBlocks, InspectorControls } from '@wordpress/block-editor';
import { PanelBody, TextControl, RadioControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import metadata from './block.json';
import './index.css';

registerBlockType( metadata.name, {
    edit: ( { attributes, setAttributes } ) => {
        const { navigationTitle, headingVisibility } = attributes;

        const blockProps = useBlockProps( {
            className: 'navigation-text-item',
        } );

        return (
            <>
                <InspectorControls>
                    <PanelBody title={ __( 'Item-Einstellungen', 'navigation-text-block' ) }>
                        <TextControl
                            label={ __( 'Navigations-Titel', 'navigation-text-block' ) }
                            value={ navigationTitle }
                            onChange={ ( value ) => setAttributes( { navigationTitle: value } ) }
                            placeholder={ __( 'z. B. Einleitung', 'navigation-text-block' ) }
                        />
                        <RadioControl
                            label={ __( 'Überschrift im Inhalt anzeigen', 'navigation-text-block' ) }
                            selected={ headingVisibility }
                            options={ [
                                { label: __( 'Immer anzeigen',        'navigation-text-block' ), value: 'always' },
                                { label: __( 'Nur mobil anzeigen',    'navigation-text-block' ), value: 'mobile-only' },
                                { label: __( 'Komplett ausblenden',   'navigation-text-block' ), value: 'hidden' },
                            ] }
                            onChange={ ( value ) => setAttributes( { headingVisibility: value } ) }
                        />
                    </PanelBody>
                </InspectorControls>

                <div { ...blockProps }>
                    <div className="navigation-text-item__header">
                        <span className="navigation-text-item__counter-placeholder">—</span>
                        <span className="navigation-text-item__title-display">
                            { navigationTitle || <em>{ __( '(Kein Navigations-Titel gesetzt)', 'navigation-text-block' ) }</em> }
                            { headingVisibility === 'mobile-only' && (
                                <span className="navigation-text-item__visibility-hint"> { __( '(nur mobil)', 'navigation-text-block' ) }</span>
                            ) }
                            { headingVisibility === 'hidden' && (
                                <span className="navigation-text-item__visibility-hint"> { __( '(ausgeblendet)', 'navigation-text-block' ) }</span>
                            ) }
                        </span>
                    </div>
                    <div className="navigation-text-item__body">
                        <InnerBlocks
                            renderAppender={ InnerBlocks.ButtonBlockAppender }
                        />
                    </div>
                </div>
            </>
        );
    },

    save: ( { attributes } ) => {
        const { navigationTitle, headingVisibility } = attributes;

        const blockProps = useBlockProps.save( {
            className: 'navigation-text-item',
            'data-nav-title': navigationTitle,
            'data-heading-visibility': headingVisibility,
        } );

        return (
            <div { ...blockProps }>
                <div className="navigation-text-item__anchor-target" aria-hidden="true"></div>
                <div className={ `navigation-text-item__header heading-visibility--${ headingVisibility }` }>
                    <span className="navigation-text-item__counter" aria-hidden="true"></span>
                    <h3 className="navigation-text-item__title">{ navigationTitle }</h3>
                </div>
                <div className="navigation-text-item__body">
                    <InnerBlocks.Content />
                </div>
            </div>
        );
    },
} );
