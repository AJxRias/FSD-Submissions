// ============================================================
// VANILLA JAVASCRIPT DOM MANIPULATION
// ============================================================

// --- 1. getElementById + innerHTML: change text ---
document.getElementById('btn-change-text').addEventListener('click', function () {
  const el = document.getElementById('dynamic-text');
  el.innerHTML = '<strong>Text changed!</strong> Using <em>getElementById</em> and <em>innerHTML</em>.';
});

// --- 2. getElementsByTagName + getElementsByClassName: change CSS ---
let toggled = false;
document.getElementById('btn-change-css').addEventListener('click', function () {
  // getElementsByTagName example: change color of all <p> in that section
  const paragraphs = document.getElementById('section-css').getElementsByTagName('p');
  // getElementsByClassName example
  const sections = document.getElementsByClassName('section-title');

  toggled = !toggled;
  const el = document.getElementById('styled-text');

  if (toggled) {
    el.style.color = '#e74c3c';
    el.style.fontSize = '1.3rem';
    el.style.fontWeight = 'bold';
    el.style.position = 'relative';
    el.style.left = '20px';
  } else {
    el.style.color = '#333';
    el.style.fontSize = '1rem';
    el.style.fontWeight = 'normal';
    el.style.left = '0px';
  }
  console.log('paragraphs found via getElementsByTagName:', paragraphs.length);
  console.log('section titles found via getElementsByClassName:', sections.length);
});

// --- 3. Change image source on button click ---
const images = [
  'https://picsum.photos/seed/nature/300/160',
  'https://picsum.photos/seed/city/300/160',
  'https://picsum.photos/seed/tech/300/160',
  'https://picsum.photos/seed/abstract/300/160',
];
let imgIndex = 0;

document.getElementById('btn-change-img').addEventListener('click', function () {
  imgIndex = (imgIndex + 1) % images.length;
  const imgEl = document.getElementById('demo-img');
  imgEl.src = images[imgIndex];
  imgEl.alt = 'Image ' + (imgIndex + 1);
});

// --- 4. Add a text node + attach to parent; Delete a node ---
document.getElementById('btn-add-node').addEventListener('click', function () {
  const list = document.getElementById('item-list');
  const li = document.createElement('li');
  const textNode = document.createTextNode('New Item ' + (list.children.length + 1));
  li.appendChild(textNode);          // attach text node to <li>
  list.appendChild(li);              // attach <li> to parent <ul>
});

document.getElementById('btn-delete-node').addEventListener('click', function () {
  const list = document.getElementById('item-list');
  if (list.lastElementChild) {
    list.removeChild(list.lastElementChild);  // delete a node
  }
});


// ============================================================
// JQUERY OPERATIONS
// ============================================================

$(document).ready(function () {

  // --- 5a. Change button text using jQuery ---
  let btnClicks = 0;
  $('#btn-toggle-text').on('click', function () {
    btnClicks++;
    $(this).text(btnClicks % 2 === 0 ? 'Click to Change My Text' : 'Text Changed by jQuery! 🎉');
  });

  // --- 5b. Set background-image using jQuery CSS property ---
  $('#btn-set-bg').on('click', function () {
    $('#bg-box').css({
      'background-image': 'url(https://picsum.photos/seed/mountain/780/100)',
      'background-size': 'cover',
      'background-position': 'center',
      'color': '#fff',
      'font-weight': 'bold',
    }).text('Background image set using jQuery .css()!');
  });

  // --- 5c. Access HTML form data using jQuery ---
  $('#btn-get-form').on('click', function () {
    const name = $('#form-name').val();
    const email = $('#form-email').val();
    if (name || email) {
      $('#form-output').html(
        '📋 Name: <strong>' + (name || 'N/A') + '</strong> | Email: <strong>' + (email || 'N/A') + '</strong>'
      );
    } else {
      $('#form-output').text('Please enter at least a name or email.');
    }
  });

  // --- 5d. Add attribute using jQuery ---
  $('#btn-add-attr').on('click', function () {
    $('#attr-img').attr('title', 'Image attribute added by jQuery!');
    $(this).text('Attribute Added ✓').prop('disabled', true);
    alert('title attribute added to image: "' + $('#attr-img').attr('title') + '"');
  });

});
