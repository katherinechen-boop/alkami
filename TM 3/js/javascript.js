// JavaScript Document

$(document).ready(function(){
	
  
$(function(){
  var $body      = $('.aside_content');
  var $container = $('.aside_content');  // your scrollable element
  var threshold  = 55;                   // px scrolled before toggling

  $container.on('scroll', function(){
    // how far we've scrolled inside .aside_content
    if ( $(this).scrollTop() >= threshold ) {
      $body.addClass('scrolled-up');
    } else {
      $body.removeClass('scrolled-up');
    }
  });
});
	
		
// Handle account card clicks on dashboard
$('.card.account').on('click', function(e) {
  // Prevent button clicks from triggering card click
  if ($(e.target).closest('button').length) {
    return;
  }

  // Get account name from clicked card (remove color indicator)
  var accountNameElement = $(this).find('.account_name');
  var accountText = accountNameElement.text().trim();

  // Navigate to accounts page with selected account
  window.location.href = 'dashboard_accounts.html?account=' + encodeURIComponent(accountText);
});

// Load selected account name on accounts page
if (window.location.pathname.includes('dashboard_accounts.html')) {
  var urlParams = new URLSearchParams(window.location.search);
  var selectedAccount = urlParams.get('account');

  if (selectedAccount) {
    // Update the account search input with selected account name
    $('.account_search input[type="search"]').attr('placeholder', selectedAccount).val('');
  }
}

}); //-----------------------end code document ready--------------------------//



    document.addEventListener('DOMContentLoaded', () => {
      const tabsContainer = document.querySelector('#Tabs');
      let longPressTimer = null;
      let isDragMode = false;
      let draggingEl, placeholder, helper, offsetX, offsetY;

      function getDragAfterElement(container, x) {
        const tabs = [...container.querySelectorAll('.tab')].filter(el => el !== draggingEl);
        return tabs.reduce((closest, child) => {
          const box = child.getBoundingClientRect();
          const offset = x - box.left - box.width / 2;
          if (offset < 0 && offset > closest.offset) {
            return { offset, element: child };
          }
          return closest;
        }, { offset: Number.NEGATIVE_INFINITY, element: null }).element;
      }

      function startDrag(e) {
        tabsContainer.classList.add('drag-mode');
        draggingEl = e.target.closest('.tab');
        const rect = draggingEl.getBoundingClientRect();
        offsetX = e.pageX - rect.left;
        offsetY = e.pageY - rect.top;
        helper = draggingEl.cloneNode(true);
        helper.classList.add('helper');
        helper.style.width = rect.width + 'px';
        helper.style.height = rect.height + 'px';
        helper.style.left = rect.left + 'px';
        helper.style.top = rect.top + 'px';
        document.body.appendChild(helper);
        placeholder = document.createElement('div');
        placeholder.className = 'placeholder';
        placeholder.style.width = rect.width + 'px';
        tabsContainer.insertBefore(placeholder, draggingEl.nextSibling);
        draggingEl.style.display = 'none';
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
      }

      function onMouseMove(e) {
        helper.style.left = e.pageX - offsetX + 'px';
        helper.style.top = e.pageY - offsetY + 'px';
        const after = getDragAfterElement(tabsContainer, e.clientX);
        if (after == null) tabsContainer.appendChild(placeholder);
        else tabsContainer.insertBefore(placeholder, after);
      }

      function onMouseUp(e) {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
        tabsContainer.insertBefore(draggingEl, placeholder);
        draggingEl.style.display = '';
        placeholder.remove();
        helper.remove();
        tabsContainer.classList.remove('drag-mode');
        draggingEl = placeholder = helper = null;
      }

      tabsContainer.addEventListener('mousedown', e => {
        const tab = e.target.closest('.tab');
        if (!tab) return;
        longPressTimer = setTimeout(() => {
          isDragMode = true;
          startDrag(e);
        }, 1000);
      });

      tabsContainer.addEventListener('mouseup', e => {
        clearTimeout(longPressTimer);
        if (!isDragMode && e.target.closest('.tab')) {
          const tab = e.target.closest('.tab');
          document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
          document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
          tab.classList.add('active');
          document.getElementById(tab.dataset.target).classList.add('active');
        }
        isDragMode = false;
      });
    });
