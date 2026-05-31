/* DemoDeck: drag-to-reorder the Demo Sites list table and persist the new
   order over AJAX. ajaxurl + nonce are provided via wp_localize_script. */
jQuery( document ).ready( function ( $ ) {
	$( 'table.wp-list-table #the-list' ).sortable( {
		items: 'tr',
		cursor: 'move',
		axis: 'y',
		helper: function ( e, tr ) {
			var $originals = tr.children();
			var $helper = tr.clone();
			$helper.children().each( function ( index ) {
				$( this ).width( $originals.eq( index ).width() );
			} );
			return $helper;
		},
		update: function () {
			var postIDs = $( this ).sortable( 'toArray', { attribute: 'id' } );
			var sortedIDs = postIDs.map( function ( id ) {
				return id.replace( 'post-', '' );
			} );

			$.ajax( {
				url: demodeckSort.ajaxurl,
				type: 'POST',
				data: {
					action: 'demodeck_update_post_order',
					order: sortedIDs,
					security: demodeckSort.nonce
				},
				success: function () {
					$( '#the-list tr' )
						.css( 'transition', 'background-color 0.5s' )
						.css( 'background-color', '#f0f6fc' );
					setTimeout( function () {
						$( '#the-list tr' ).css( 'background-color', 'transparent' );
					}, 500 );
				}
			} );
		}
	} );
} );
