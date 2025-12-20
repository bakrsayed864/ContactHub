var nameEle = document.getElementById('fullname');
var phoneEle = document.getElementById('phone');
var emailEle = document.getElementById('email');
var addressEle = document.getElementById('address');
var groupEle = document.getElementById('group');
var notEle = document.getElementById('note');
var savebtnEle = document.getElementById('savebtn');
var editbtnEle = document.getElementById('editbtn');
var modalEl = document.getElementById('exampleModalCenter');
var contactsrowEle = document.getElementById('contactsrow');
var favoriteEle = document.getElementById("favoriteinput");
var emergencyEle = document.getElementById("emergencyinput");
var favIconEle = document.getElementById("fav-icon");
var emergIconEle = document.getElementById("emerg-icon");
var totalNumberEle = document.getElementById("totalnum");
var favNumberEle = document.getElementById("favnum");
var emergencyNumberEle = document.getElementById("emergnum");
var emergencyLisEle = document.getElementById("mergencyList");
var favoritesListEle = document.getElementById("favoritesList");
var totalcontactsEle = document.getElementById('totalcontactsnum');
var searchBarEle = document.getElementById('searchbar');

var contacts = [];
var favourites = [];
var emergencies = [];

function Add() {
  const phoneExist = contacts.some(
    c => c.phoneNumber === phoneEle.value
  );

  if (nameEle.value == '') {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact! !",
    });
    return;
  }

  if (phoneExist) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Phone number already exists!",
    });
    return;
  }

  if (phoneEle.value == '') {
    Swal.fire({
      icon: "error",
      title: "Missing Phone",
      text: "Please enter a phone number!",
    });
    return;
  }


  var contact = {
    fullname: nameEle.value,
    phoneNumber: phoneEle.value,
    address: addressEle.value,
    email: emailEle.value,
    group: groupEle.value,
    not: notEle.value,
    isFav: favoriteEle.checked,
    isemergency: emergencyEle.checked
  };

  if (contact.isFav == true) {
    favourites.push({ name: contact.fullname, phoneNumber: contact.phoneNumber });
    localStorage.setItem('favourites', JSON.stringify(favourites));
    ViewFavourites();
  }

  if (contact.isemergency == true) {
    emergencies.push({ name: contact.fullname, phoneNumber: contact.phoneNumber });
    localStorage.setItem('emerigencies', JSON.stringify(emergencies));
    ViewEmergencies();
  }

  contacts.push(contact);
  localStorage.setItem('contactList', JSON.stringify(contacts));
  viewContacts();
  console.log(localStorage.getItem('contactList'));

  Swal.fire({
    icon: "success",
    title: "Your work has been saved",
    showConfirmButton: false,
    timer: 1500
  });


  bootstrap.Modal.getInstance(modalEl).hide();
}

function viewContacts(searchedList) {
  var box = "";
  console.log('contacts', localStorage.getItem('contactList'))
  console.log('emergencies', localStorage.getItem('emerigencies'))
  console.log('favourites', localStorage.getItem('favourites'))

  if (localStorage.getItem('contactList') != null)
    contacts = JSON.parse(localStorage.getItem('contactList'));

  if (localStorage.getItem('emerigencies'))
    emergencies = JSON.parse(localStorage.getItem('emerigencies'));

  if (localStorage.getItem('favourites'))
    favourites = JSON.parse(localStorage.getItem('favourites'));

  totalNumberEle.innerHTML = contacts.length;
  emergencyNumberEle.innerHTML = emergencies.length;
  favNumberEle.innerHTML = favourites.length;


  totalcontactsEle.innerHTML = contacts.length;
 
  if (contacts.length == 0) {
    box = `
    <div class="d-flex justify-content-center align-items-center"> 
      <div class="text-center py-5">
      <i class="fa-solid fa-address-book p-4 rounded-3 shadow-none" style="background-color:#F3F4F6 !important; color:#D1D5DC "></i>
      <p>No contents found</p>
      <p>Click "Add Contact" to get started</p></div>
    </div>
    `
  }
  else {
    var list = searchedList ?? contacts;
    for (var i = 0; i < list.length; i++) {
      var fullName = list[i].fullname.trim();

      var parts = fullName.split(/\s+/);
      var firstLetter = parts[0][0];
      var lastLetter = parts.length > 1 ? parts[parts.length - 1][0] : '';

      var initials = firstLetter + lastLetter;
      box += `
        <div class="col-md-6 col-xs-12 contact-card">
              <div class="inner border border-1 border-gray p-0 rounded-4 overflow-hidden shadow-sm">
                <div class="p-3 bg-white">
                  <div class="d-flex align-items-center gap-2 ">
                    <div class="bg-danger d-flex justify-content-center align-items-center rounded-4 position-relative" style="height:60px; width:60px">
                      <p class="fw-bold fs-5" style="color:white">
                        ${initials}
                      </p>
                    <i class="fa-solid favicon fa-star ${!list[i].isFav ? 'd-none' : ''} position-absolute  p-1 small rounded-5 border border-2 z-2" style="color:white; background-color: #FFB900"></i>
                    <i class="fa-solid emergicon ${!list[i].isemergency ? 'd-none' : ''} fa-heart-pulse position-absolute  p-1 small rounded-5 border border-2 z-2" style="color:white; background-color: #FF2056"></i>
                    </div>
                    <div class="content">
                      <h2 class="m-0 fs-6 fw-bold mb-2">${list[i].fullname}</h2>

                      <i class="fa-solid fa-phone small me-2 p-1 rounded-2"
                        style="background-color: #DBEAFE; color: #155DFC;"></i>
                      <p class="text-muted small m-0 d-inline-block">
                        ${list[i].phoneNumber}
                      </p>
                    </div>
                  </div>

                  <div class="mail my-2">
                    <i class="fa-solid fa-envelope p-2 me-1 rounded-2 small"
                      style="background-color: #EDE9FE; color: #7F22FE;"></i>
                    <span>${list[i].email}</span>
                  </div>

                  <div class="mail my-2">
                    <i class="fa-solid fa-location-dot p-2 me-1 rounded-2 small"
                      style="background-color: #D0FAE5; color:#009966"></i>
                    <span>${list[i].address}</span>
                  </div>

                  <span class="p-1 small ${list[i].group} rounded-3">${list[i].group}</span>
                  
                  <span class="${list[i].isemergency ? '' : 'd-none'} p-1 small rounded-3 p-1" style="background-color:#FFF1F2; color:red">
                    <i class="fa-solid fa-heart-pulse"></i> Emergencies
                  </span>
                </div>

                <div class="footer bg-light p-3 d-flex align-items-center justify-content-between">
                  <div class="left">
                    <i class="fa-solid fa-phone p-2 me-1 rounded-2 small"
                      style="background-color: #e9f5ef; color:#009966"></i>

                    <i class="fa-solid fa-envelope p-2 me-1 rounded-2 small"
                      style="background-color: #efedf8; color:#7F22FE"></i>
                  </div>

                  <div class="right">
                    <i id="fav-icon" onclick="Fave(event,${i})"  class="${list[i].isFav ? 'fa-solid' : 'fa-regular'} fa-star fav-icon p-2 me-1 rounded-2" style="${list[i].isFav ? 'background-color: #FEF3C6; color: #FFB900' : ''}"></i>

                    <i id="emerg-icon" onclick="Emerge(event, ${i})" class="${list[i].isemergency ? 'fa-solid fa-heart-pulse' : 'fa-regular fa-heart'} emerg-icon p-2 me-1 rounded-2" style="${list[i].isemergency ? 'background-color: #FFE4E6; color: red' : ''}"></i>
                    <i class="fa-solid fa-pen p-2 me-1 rounded-2 text-muted" onclick="populateForEdite(${i})"></i>
                    <i onclick="remove(${i})" class="fa-solid fa-trash p-2 me-1 rounded-2 text-muted"></i>
                  </div>
                </div>
              </div>
            </div>
        `


    }
  }
  contactsrowEle.innerHTML = box;
}

function ViewFavourites() {
  var box = '';

  if (favourites.length == 0)
    box = `<p class="py-5 text-center">No favorites yet</p>`

  else {
    for (var i = 0; i < favourites.length; i++) {
      var fullName = favourites[i].name.trim();

      var parts = fullName.split(/\s+/);
      var firstLetter = parts[0][0];
      var lastLetter = parts.length > 1 ? parts[parts.length - 1][0] : '';

      var initials = firstLetter + lastLetter;
      box += `
      <div class="d-flex align-items-center justify-content-between m-3 p-2 bg-light  rounded-3 ">
                <div class="d-flex align-items-center gap-2">
                  <p class="rounded-3 d-flex justify-content-center align-items-center bg-danger" style="height:40px; width:40px">${initials}</p>
                   
                  <div>
                    <h2 class=" fs-6">${favourites[i].name}</h2>
                    <p class="small text-muted">${favourites[i].phoneNumber}</p>
                  </div>
                </div>

                <i class="fa-solid fa-phone p-2 me-1 rounded-2 small"
                      style="background-color: #e9f5ef; color:#009966"></i>
              </div>
      `
    }
  }

  favoritesListEle.innerHTML = box;
}

function ViewEmergencies() {
  var box = '';

  if (emergencies.length == 0)
    box = `<p class="py-5 text-center">No emergency contacts</p>`

  else {
    for (var i = 0; i < emergencies.length; i++) {
      var fullName = emergencies[i].name.trim();

      var parts = fullName.split(/\s+/);
      var firstLetter = parts[0][0];
      var lastLetter = parts.length > 1 ? parts[parts.length - 1][0] : '';

      var initials = firstLetter + lastLetter;
      box += `
      <div class="d-flex align-items-center justify-content-between m-3 p-2 bg-light  rounded-3 ">
                <div class="d-flex align-items-center gap-2">
                  <p class="rounded-3 d-flex justify-content-center align-items-center bg-danger" style="height:40px; width:40px">${initials}</p>
                   
                  <div>
                    <h2 class=" fs-6">${emergencies[i].name}</h2>
                    <p class="small text-muted">${emergencies[i].phoneNumber}</p>
                  </div>
                </div>

                <i class="fa-solid fa-phone p-2 me-1 rounded-2 small"
                      style="background-color: #e9f5ef; color:#009966"></i>
              </div>
      `
    }
  }

  emergencyLisEle.innerHTML = box;
}

function search() {

  var token = searchBarEle.value;
  if (token != '') {

    //get token from seach bar 
    const t = token.toLowerCase();

    var searchedList = contacts.filter(cont =>
      (cont.fullname ?? "").toLowerCase().includes(t) ||
      (cont.email ?? "").toLowerCase().includes(t) ||
      (cont.phoneNumber ?? "").includes(t)
    );

    viewContacts(searchedList);
  }
  else
    viewContacts();
}

searchBarEle.addEventListener("keyup", function () {
  search();
})

var edtitedIndex = 0;
function populateForEdite(index) {
  edtitedIndex = index;

  const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
  modal.show();

  var contact = contacts[index];

  nameEle.value = contact.fullname;
  phoneEle.value = contact.phoneNumber;
  addressEle.value = contact.address;
  emailEle.value = contact.email;
  groupEle.value = contact.group;
  notEle.value = contact.not;
  favoriteEle.checked = contact.isFav;
  emergencyEle.checked = contact.isemergency;

  editbtnEle.classList.remove('d-none');
  savebtnEle.classList.add('d-none');
}

function Edit() {
  //edite contact 
  console.log("index from edite is ", edtitedIndex)

  if (contacts[edtitedIndex].isFav && favoriteEle.checked) {
    var favIndex = favourites.findIndex(
      fav => fav.phoneNumber === contacts[edtitedIndex].phoneNumber
    )

    if (favIndex != -1) {
      favourites[favIndex].phoneNumber = phoneEle.value;
      favourites[favIndex].name = nameEle.value;
    }
  }
  else if (contacts[edtitedIndex].isFav && !favoriteEle.checked) {
    favourites = favourites.filter(
      fav => fav.phoneNumber != contacts[edtitedIndex].phoneNumber
    )
  }

  if (contacts[edtitedIndex].isemergency && emergencyEle.checked) {
    var emgIndex = emergencies.findIndex(
      em => em.phoneNumber === contacts[edtitedIndex].phoneNumber
    )

    if (emgIndex != -1) {
      emergencies[emgIndex].phoneNumber = phoneEle.value;
      emergencies[emgIndex].name = nameEle.value;
    }
  }

  else if (contacts[edtitedIndex].isemergency && !emergencyEle.checked) {
    emergencies = emergencies.filter(
      em => em.phoneNumber != contacts[edtitedIndex].phoneNumber
    )
  }

  contacts[edtitedIndex].fullname = nameEle.value;
  contacts[edtitedIndex].phoneNumber = phoneEle.value;
  contacts[edtitedIndex].address = addressEle.value;
  contacts[edtitedIndex].email = emailEle.value;
  contacts[edtitedIndex].group = groupEle.value;
  contacts[edtitedIndex].not = notEle.value;
  contacts[edtitedIndex].isFav = favoriteEle.checked;
  contacts[edtitedIndex].isemergency = emergencyEle.checked



  Swal.fire({
    icon: "success",
    title: "Updated!",
    text: "Contact has been updated successfully.",
    showConfirmButton: false,
    timer: 1500
  });

  localStorage.setItem('contactList', JSON.stringify(contacts));
  localStorage.setItem('emerigencies', JSON.stringify(emergencies));
  localStorage.setItem('favourites', JSON.stringify(favourites));
  viewContacts();
  ViewEmergencies();
  ViewFavourites();
  savebtnEle.classList.remove('d-none');
  editbtnEle.classList.add('d-none')
}


function remove(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: "Are you sure you want to delete ba? This action cannot be undone.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete it!"
  }).then((result) => {
    if (result.isConfirmed) {
      if (contacts[index].isFav) {
        favourites = favourites.filter(fav =>
          fav.phoneNumber != contacts[index].phoneNumber
        )
        ViewFavourites();
        localStorage.setItem('favourites', JSON.stringify(favourites));
      }

      if (contacts[index].isemergency) {
        emergencies = emergencies.filter(em =>
          em.phoneNumber != contacts[index].phoneNumber
        )
        ViewEmergencies();
        localStorage.setItem('emerigencies', JSON.stringify(emergencies))
      }

      contacts.splice(index, 1);
      localStorage.setItem('contactList', JSON.stringify(contacts));
      viewContacts();
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success"
      });
    }
  });


}

function Emerge(e, index) {
  const clickedIcon = e.target;

  if (clickedIcon.classList.contains("fa-heart")) {
    clickedIcon.classList.remove("fa-heart");
    clickedIcon.classList.remove("fa-regular");
    clickedIcon.classList.add("fa-heart-pulse");
    clickedIcon.classList.add("fa-solid");
    clickedIcon.style.backgroundColor = "#FFE4E6";
    clickedIcon.style.color = "red";

    emergencies.push({ name: contacts[index].fullname, phoneNumber: contacts[index].phoneNumber });
    contacts[index].isemergency = true;

  }

  else {
    clickedIcon.classList.remove("fa-heart-pulse");
    clickedIcon.classList.remove("fa-solid");
    clickedIcon.classList.add("fa-heart");
    clickedIcon.classList.add("fa-regular");
    clickedIcon.style.backgroundColor = "#FAFBFC";

    emergencies = emergencies.filter(em =>
      em.phoneNumber !== contacts[index].phoneNumber
    );
    contacts[index].isemergency = false;
  }
  emergencyNumberEle.innerHTML = emergencies.length
  localStorage.setItem('emerigencies', JSON.stringify(emergencies));
  localStorage.setItem('contactList', JSON.stringify(contacts));
  ViewEmergencies()
  viewContacts();
  console.log(emergencies);
}


function Fave(e, index) {
  const clickedIcon = e.target;

  if (clickedIcon.classList.contains("fa-regular")) {
    clickedIcon.classList.remove('fa-regular');
    clickedIcon.classList.add('fa-solid');
    clickedIcon.style.backgroundColor = '#FEF3C6';
    clickedIcon.style.color = '#FFB900';

    favourites.push({ name: contacts[index].fullname, phoneNumber: contacts[index].phoneNumber });
    contacts[index].isFav = true;
  }
  else {
    clickedIcon.classList.add('fa-regular');
    clickedIcon.classList.remove('fa-solid');
    clickedIcon.style.backgroundColor = '#FAFBFC';
    clickedIcon.style.color = 'gray';

    favourites = favourites.filter(fav =>
      fav.phoneNumber !== contacts[index].phoneNumber
    );
    contacts[index].isFav = false;
  }
  favNumberEle.innerHTML = favourites.length;
  localStorage.setItem('favourites', JSON.stringify(favourites));
  localStorage.setItem('contactList', JSON.stringify(contacts));

  ViewFavourites();
  viewContacts();
  console.log(favourites);
}

savebtnEle.addEventListener('click', function () {
  Add()
})

editbtnEle.addEventListener('click', function () {

  Edit()
  bootstrap.Modal.getInstance(modalEl).hide();
})

viewContacts();
ViewFavourites();
ViewEmergencies();

/*validation*/
function productNameValidation() {
  var regex = /^[A-Z][a-z]{3,7}$/;

  if (regex.test(prodName.value)) {
    prodName.classList.add("is-valid");
    prodName.classList.remove("is-invalid");
    prodName.nextElementSibling.classList.replace("d-block", "d-none");
    return true;
  } else {
    prodName.classList.add("is-invalid");
    prodName.classList.remove("is-valid");
    prodName.nextElementSibling.classList.replace("d-none", "d-block");
    return false;
  }
}