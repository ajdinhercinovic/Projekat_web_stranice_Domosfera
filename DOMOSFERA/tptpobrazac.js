/* Forma */
document.addEventListener('DOMContentLoaded', function() {
  var form = document.getElementById('contact-form');
  var submitButton = form.querySelector('button[type="submit"]');
  var inputs = form.querySelectorAll('input, textarea');

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var imeInput = document.querySelector('.ime');
    var prezimeInput = document.querySelector('.prezime');
    var telefonInput = document.querySelector('.telefon');
    var emailInput = document.querySelector('.email');
    var porukaInput = document.querySelector('.poruka');
    var greskaPoruka = document.getElementById('greska');
    var uspjehPoruka = document.getElementById('uspjelo');

    if (!imeInput.checkValidity() || !prezimeInput.checkValidity() || !telefonInput.checkValidity() || !emailInput.checkValidity() || !porukaInput.checkValidity()) {
      greskaPoruka.style.display = 'flex';
      uspjehPoruka.style.display = 'none';
    } else {
      greskaPoruka.style.display = 'none';
      uspjehPoruka.style.display = 'flex';
      disableForm();
    }
  });

  function disableForm() {
    submitButton.disabled = true;
    inputs.forEach(function(input) {
      input.disabled = true;
    });
  }

  inputs.forEach(function(input) {
    input.addEventListener('input', function() {
      var greskaPoruka = document.getElementById('greska');
      if (!this.checkValidity()) {
        greskaPoruka.style.display = 'flex';
      } else {
        greskaPoruka.style.display = 'none';
      }
    });
  });
});

/* Galerija */

function myFunction1(img) {
  var expandImg = document.getElementById("expandedImg1");
  expandImg.src = img.src;
  expandImg.parentElement.style.display = "flex";
  var imageUrl = img.src;
  var pozadinaElement = document.querySelector('.pozadina');
  pozadinaElement.style.backgroundImage = 'url(' + imageUrl + ')'
}

function myFunction2(img) {
  var expandImg = document.getElementById("expandedImg2");
  expandImg.src = img.src;
  expandImg.parentElement.style.display = "flex";
  var imageUrl = img.src;
  var pozadinaElement = document.querySelector('#br2');
  pozadinaElement.style.backgroundImage = 'url(' + imageUrl + ')'
}

function myFunction3(img) {
  var expandImg = document.getElementById("expandedImg3");
  expandImg.src = img.src;
  expandImg.parentElement.style.display = "flex";
  var imageUrl = img.src;
  var pozadinaElement = document.querySelector('#br3');
  pozadinaElement.style.backgroundImage = 'url(' + imageUrl + ')'
}

function myFunction4(img) {
  var expandImg = document.getElementById("expandedImg4");
  expandImg.src = img.src;
  expandImg.parentElement.style.display = "flex";
  var imageUrl = img.src;
  var pozadinaElement = document.querySelector('#br4');
  pozadinaElement.style.backgroundImage = 'url(' + imageUrl + ')'
}

function myFunction5(img) {
  var expandImg = document.getElementById("expandedImg5");
  expandImg.src = img.src;
  expandImg.parentElement.style.display = "flex";
  var imageUrl = img.src;
  var pozadinaElement = document.querySelector('#br5');
  pozadinaElement.style.backgroundImage = 'url(' + imageUrl + ')'
}

function myFunction6(img) {
  var expandImg = document.getElementById("expandedImg6");
  expandImg.src = img.src;
  expandImg.parentElement.style.display = "flex";
  var imageUrl = img.src;
  var pozadinaElement = document.querySelector('#br6');
  pozadinaElement.style.backgroundImage = 'url(' + imageUrl + ')'
}

function myFunction7(img) {
  var expandImg = document.getElementById("expandedImg7");
  expandImg.src = img.src;
  expandImg.parentElement.style.display = "flex";
  var imageUrl = img.src;
  var pozadinaElement = document.querySelector('#br7');
  pozadinaElement.style.backgroundImage = 'url(' + imageUrl + ')'
}

