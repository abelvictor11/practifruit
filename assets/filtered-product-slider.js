// assets/filtered-product-slider.js

document.addEventListener('DOMContentLoaded', function() {
  function initializeSlick() {
    if ($('.slider').length && !$('.slider').hasClass('slick-initialized')) {
      $('.slider').slick({
        infinite: true,
        slidesToShow: 5,
        slidesToScroll: 1,
        responsive: [
          {
            breakpoint: 768,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 1
            }
          }
        ]
      });
    }
  }

  function initializeAjaxCart() {
    $('form.variants').off('submit').on('submit', function(event) {
      event.preventDefault();

      var form = $(this);
      var formData = form.serialize();

      $.ajax({
        type: 'POST',
        url: form.attr('action'),
        data: formData,
        dataType: 'json',
        success: function(response) {
          form.find('.feedback-text').text('Producto añadido al carrito').show().delay(3000).fadeOut();
          updateCartIcon();
        },
        error: function(response) {
          form.find('.feedback-text').text('Hubo un error al añadir el producto al carrito').show().delay(3000).fadeOut();
        }
      });
    });

    function updateCartIcon() {
      $.ajax({
        url: '/cart.js',
        dataType: 'json',
        success: function(cart) {
          var cartCount = cart.item_count;
          $('.cart-icon .cart-count').text(cartCount);
        }
      });
    }

    $('[data-plus-quantity]').off('click').on('click', function() {
      var input = $(this).siblings('input[name="quantity"]');
      var currentVal = parseInt(input.val());
      if (!isNaN(currentVal)) {
        input.val(currentVal + 1);
      }
    });

    $('[data-minus-quantity]').off('click').on('click', function() {
      var input = $(this).siblings('input[name="quantity"]');
      var currentVal = parseInt(input.val());
      if (!isNaN(currentVal) && currentVal > 1) {
        input.val(currentVal - 1);
      }
    });
  }

  const sliderWrapper = document.querySelector('.filtered-product-slider-wrapper');
  const productSlider = document.getElementById('filtered-product-slider');

  if (sliderWrapper && productSlider) {
    sliderWrapper.addEventListener('change', function(event) {
      if (event.target.matches('.filter-control')) {
        const selectedFilter = event.target.value;
        fetchFilteredProducts(selectedFilter);
      }
    });
  }

  function fetchFilteredProducts(filter) {
    const collectionHandle = sliderWrapper.dataset.collectionHandle;
    fetch(`/collections/${collectionHandle}?view=${filter}`)
      .then(response => response.text())
      .then(data => {
        productSlider.innerHTML = data;
        initializeSlick();
        initializeAjaxCart();
      })
      .catch(error => console.error('Error fetching filtered products:', error));
  }

  // Initialize slick slider and AJAX cart on page load
  initializeSlick();
  initializeAjaxCart();
});
