import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, InnerBlocks, InspectorControls } from '@wordpress/block-editor';
import { PanelBody, RadioControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { useSelect } from '@wordpress/data';
import './index.css';
import metadata from './block.json';

registerBlockType( metadata.name, {
    edit: ( { attributes, setAttributes, clientId } ) => {
        const { counterType } = attributes;

        const blockProps = useBlockProps( {
            className: `navigation-text-block counter-type-${ counterType }`,
        } );

        // Fetch child blocks to render nav title preview in the editor
        const innerBlocks = useSelect(
            ( select ) => select( 'core/block-editor' ).getBlocks( clientId ),
            [ clientId ]
        );

        return (
            <>
                <InspectorControls>
                    <PanelBody title={ __( 'Navigations-Einstellungen', 'navigation-text-block' ) }>
                        <RadioControl
                            label={ __( 'Zählvariante', 'navigation-text-block' ) }
                            selected={ counterType }
                            options={ [
                                { label: __( 'Zahlen (1, 2, 3 …)', 'navigation-text-block' ), value: 'numbers' },
                                { label: __( 'Buchstaben (A, B, C …)', 'navigation-text-block' ),  value: 'letters' },
                            ] }
                            onChange={ ( value ) => setAttributes( { counterType: value } ) }
                        />
                    </PanelBody>
                </InspectorControls>

                <div { ...blockProps }>
                    {/* Left nav preview in editor */}
                    <div className="navigation-text-block__nav-preview">
                        <div className="navigation-text-block__nav-counters">
                            { innerBlocks.map( ( block, index ) => (
                                <div key={ block.clientId } className="navigation-text-block__nav-counter">
                                    { counterType === 'numbers'
                                        ? String( index + 1 ).padStart( 2, '0' )
                                        : String.fromCharCode( 65 + index )
                                    }
                                </div>
                            ) ) }
                        </div>
                        <div className="navigation-text-block__nav-titles">
                            { innerBlocks.map( ( block ) => (
                                <div key={ block.clientId } className="navigation-text-block__nav-title-item">
                                    { block.attributes.navigationTitle || __( '(Kein Titel)', 'navigation-text-block' ) }
                                </div>
                            ) ) }
                        </div>
                    </div>

                    {/* Content (items) */}
                    <div className="navigation-text-block__content">
                        <InnerBlocks
                            allowedBlocks={ [ 'navigation-text-block/navigation-text-item' ] }
                            template={ [ [ 'navigation-text-block/navigation-text-item' ] ] }
                            renderAppender={ InnerBlocks.ButtonBlockAppender }
                        />
                    </div>
                </div>
            </>
        );
    },

    save: ( { attributes } ) => {
        const { counterType } = attributes;

        const blockProps = useBlockProps.save( {
            className: `navigation-text-block counter-type-${ counterType }`,
            'data-counter-type': counterType,
        } );

        return (
            <div { ...blockProps }>
                {/* Navigation is built dynamically via JS from the items */}
                <div className="navigation-text-block__nav" aria-label="Abschnittsnavigation">
                    <div className="navigation-text-block__nav-inner">
                        {/* Populated via frontend.js */}
                    </div>
                </div>
                <div className="navigation-text-block__content">
                    <InnerBlocks.Content />
                </div>
            </div>
        );
    },
} );
