/* DemoDeck fullscreen previewer: device-width toggles + demo selector. */
document.addEventListener( 'DOMContentLoaded', function () {
	var buttons = document.querySelectorAll( '.stp-btn' );
	var iframe = document.getElementById( 'stp-iframe' );
	buttons.forEach( function ( button ) {
		button.addEventListener( 'click', function () {
			buttons.forEach( function ( btn ) {
				btn.classList.remove( 'active' );
			} );
			this.classList.add( 'active' );
			iframe.style.width = this.getAttribute( 'data-width' );
		} );
	} );

	var demoSelector = document.getElementById( 'stp-demo-selector' );
	if ( demoSelector ) {
		demoSelector.addEventListener( 'change', function () {
			window.location.href = this.value;
		} );
	}
} );
