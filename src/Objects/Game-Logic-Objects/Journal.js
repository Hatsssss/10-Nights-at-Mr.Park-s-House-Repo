import { GHOST_DATABASE } from '../../Data/GhostData.js';

export default class Journal {
  constructor(onSubmitGuess) {
    this.isOpen = false;
    this.currentPage = 0;
    this.totalPages = 4;

    this.domElement = document.getElementById('journal-overlay');
    this.onSubmitGuess = onSubmitGuess; 
    this.ghostData = GHOST_DATABASE;

    this.init();
  }

  init() {
    this.renderGhostProfiles();
    this.setupEvidenceListeners();
    this.updateSuspectList();
    this.setupSubmitListener();
    this.populateDropdownMenu();
    this.setupNavigationListeners();
    this.renderBrowserHints();

    this.updatePageVisibility();
  }

  toggle() {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      this.domElement.classList.remove('hidden');
    } else {
      this.domElement.classList.add('hidden');
    }
  }

  setupNavigationListeners() {
    const prevBtn = document.getElementById('journal-prev-btn');
    const nextBtn = document.getElementById('journal-next-btn');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (this.currentPage > 0) {
          this.currentPage--;
          this.updatePageVisibility();
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (this.currentPage < this.totalPages - 1) {
          this.currentPage++;
          this.updatePageVisibility();
        }
      });
    }
  }

  updatePageVisibility() {
    const pages = this.domElement.querySelectorAll('.journal-page');
    pages.forEach((page, index) => {
      if (index === this.currentPage) {
        page.style.display = 'block';
      } else {
        page.style.display = 'none';
      }
    });

    const prevBtn = document.getElementById('journal-prev-btn');
    const nextBtn = document.getElementById('journal-next-btn');
    const pageNumDisplay = document.getElementById('journal-page-number');

    if (prevBtn) prevBtn.style.visibility = this.currentPage === 0 ? 'hidden' : 'visible';
    if (nextBtn) nextBtn.style.visibility = this.currentPage === this.totalPages - 1 ? 'hidden' : 'visible';
    if (pageNumDisplay) pageNumDisplay.textContent = `Page ${this.currentPage + 1} / ${this.totalPages}`;
  }

  renderGhostProfiles() {
    const listContainer = document.getElementById('ghost-list');
    if (!listContainer) return;
    listContainer.innerHTML = '';

    this.ghostData.forEach(ghost => {
      const div = document.createElement('div');
      div.className = 'ghost-entry';
      div.innerHTML = `
        <h4>${ghost.name}</h4>
        <p><strong>Hostility:</strong> ${ghost.hostility}</p>
        <p>${ghost.description}</p>
        <hr>
      `;
      listContainer.appendChild(div);
    });
  }


  renderBrowserHints() {
    const hintContainer = document.getElementById('dynamic-hints-list');
    if (!hintContainer) return;
    hintContainer.innerHTML = '';

    this.ghostData.forEach(ghost => {
      const li = document.createElement('li');
      li.style.marginBottom = "10px";
      li.innerHTML = `<strong>${ghost.name}:</strong> ${ghost.browserDescription}`;
      hintContainer.appendChild(li);
    });
  }

  populateDropdownMenu() {
    const selectDropdown = document.getElementById('final-ghost-guess');
    if (!selectDropdown) return;

    selectDropdown.innerHTML = '<option value="">-- Select Target Ghost Type --</option>';

    this.ghostData.forEach(ghost => {
      const option = document.createElement('option');
      option.value = ghost.id;
      option.textContent = ghost.name;
      selectDropdown.appendChild(option);
    });
  }

  setupEvidenceListeners() {
    const checkboxes = this.domElement.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(box => {
      box.addEventListener('change', () => this.updateSuspectList());
    });
  }

  updateSuspectList() {
    const checkedBoxes = this.domElement.querySelectorAll('input[type="checkbox"]:checked');
    const activeEvidence = Array.from(checkedBoxes).map(box => box.getAttribute('data-evidence'));

    const suspectContainer = document.getElementById('possible-ghosts');
    if (!suspectContainer) return;
    suspectContainer.innerHTML = '';

    const matchingGhosts = this.ghostData.filter(ghost => {
      return activeEvidence.every(evidence => ghost.evidence.includes(evidence));
    });

    matchingGhosts.forEach(ghost => {
      const li = document.createElement('li');
      li.textContent = ghost.name;
      suspectContainer.appendChild(li);
    });
  }

  setupSubmitListener() {
    const submitBtn = document.getElementById('submit-ghost-btn');
    const selectDropdown = document.getElementById('final-ghost-guess');

    if (!submitBtn || !selectDropdown) return;

    submitBtn.addEventListener('click', () => {
      const selectedGuess = selectDropdown.value;
      
      if (!selectedGuess) {
        alert("You must select a ghost type before filing your report!");
        return;
      }

      if (this.isOpen) this.toggle();

      if (this.onSubmitGuess) {
        this.onSubmitGuess(selectedGuess);
      }
    });
  }

  resetJournalForm() {
    const selectDropdown = document.getElementById('final-ghost-guess');
    if (selectDropdown) selectDropdown.value = "";
    
    const checkboxes = this.domElement.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(box => box.checked = false);
    
    this.updateSuspectList();
    this.currentPage = 0;
    this.updatePageVisibility();
  }
}