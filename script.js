document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing functionality...');
    
    // Modal functionality
    const modalOverlay = document.getElementById('modal-overlay');
    const successModal = document.getElementById('success-modal');
    const openModalBtn = document.querySelector('.btn-primary');
    const closeModalBtn = document.getElementById('close-modal');
    const successCloseBtn = document.getElementById('success-close-btn');
    const pledgeOptions = document.querySelectorAll('.pledge-option');
    const radioInputs = document.querySelectorAll('.radio-input');
    const continueBtns = document.querySelectorAll('.continue-btn');

    // Make sure modals are hidden initially
    if (modalOverlay) {
        modalOverlay.style.display = 'none';
    }
    if (successModal) {
        successModal.style.display = 'none';
    }

    // Hide all pledge forms initially
    const pledgeForms = document.querySelectorAll('.pledge-form');
    pledgeForms.forEach(form => {
        form.style.display = 'none';
    });

    // Open main modal
    if (openModalBtn) {
        openModalBtn.addEventListener('click', () => {
            console.log('Back this project button clicked');
            if (modalOverlay) {
                modalOverlay.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            }
        });
    }

    // Close main modal
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            if (modalOverlay) {
                modalOverlay.style.display = 'none';
                document.body.style.overflow = 'auto';
                
                // Reset radio buttons and hide pledge forms when closing modal
                radioInputs.forEach(radio => {
                    radio.checked = false;
                });
                pledgeOptions.forEach(option => {
                    option.classList.remove('selected');
                });
                pledgeForms.forEach(form => {
                    form.style.display = 'none';
                });
            }
        });
    }

    // Close main modal when clicking outside
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.style.display = 'none';
                document.body.style.overflow = 'auto';
                
                // Reset radio buttons and hide pledge forms when closing modal
                radioInputs.forEach(radio => {
                    radio.checked = false;
                });
                pledgeOptions.forEach(option => {
                    option.classList.remove('selected');
                });
                pledgeForms.forEach(form => {
                    form.style.display = 'none';
                });
            }
        });
    }

    // Close success modal
    if (successCloseBtn) {
        successCloseBtn.addEventListener('click', () => {
            if (successModal) {
                successModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Close success modal when clicking outside
    if (successModal) {
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Select pledge option - Show/Hide pledge form
    if (radioInputs.length > 0) {
        radioInputs.forEach(radio => {
            radio.addEventListener('change', () => {
                console.log('Pledge option changed:', radio.id);
                
                // Remove selected class from all options and hide all forms
                pledgeOptions.forEach(option => {
                    option.classList.remove('selected');
                    const form = option.querySelector('.pledge-form');
                    if (form) {
                        form.style.display = 'none';
                    }
                });
                
                // Add selected class to parent option and show its form
                if (radio.checked && !radio.disabled) {
                    const parentOption = radio.closest('.pledge-option');
                    parentOption.classList.add('selected');
                    
                    const pledgeForm = parentOption.querySelector('.pledge-form');
                    if (pledgeForm) {
                        pledgeForm.style.display = 'flex';
                    }
                }
            });
        });
    }

    // Continue button functionality
    if (continueBtns.length > 0) {
        continueBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Get the pledge amount
                const pledgeInput = btn.closest('.pledge-form').querySelector('.pledge-input');
                const pledgeAmount = pledgeInput ? pledgeInput.value : 0;
                
                // Validate pledge amount
                const minAmount = parseInt(pledgeInput.getAttribute('min')) || 1;
                if (parseInt(pledgeAmount) < minAmount) {
                    alert(`Please pledge at least $${minAmount}`);
                    return;
                }
                
                // Hide main modal and show success modal
                if (modalOverlay) {
                    modalOverlay.style.display = 'none';
                }
                if (successModal) {
                    successModal.style.display = 'flex';
                    document.body.style.overflow = 'hidden';
                }
            });
        });
    }

    // Bookmark functionality
    const bookmarkBtn = document.querySelector('.btn-bookmark');
    if (bookmarkBtn) {
        bookmarkBtn.addEventListener('click', function() {
            this.classList.toggle('bookmarked');
            if (this.classList.contains('bookmarked')) {
                this.querySelector('span').textContent = 'Bookmarked';
                this.style.backgroundColor = '#3cb3ab';
                this.querySelector('span').style.color = 'white';
            } else {
                this.querySelector('span').textContent = 'Bookmark';
                this.style.backgroundColor = '#f4f4f4';
                this.querySelector('span').style.color = '#7a7a7a';
            }
        });
    }

    // Add event listeners to "Select Reward" buttons
    const selectRewardBtns = document.querySelectorAll('.card1 .button');
    if (selectRewardBtns.length > 0) {
        selectRewardBtns.forEach(button => {
            button.addEventListener('click', function() {
                // Don't do anything if button is disabled
                if (this.disabled) return;
                
                // Open the modal
                if (modalOverlay) {
                    modalOverlay.style.display = 'flex';
                    document.body.style.overflow = 'hidden';
                    
                    // Get the card title to determine which option to select
                    const cardTitle = this.closest('.card1').querySelector('.title p').textContent.trim();
                    
                    // Select the corresponding radio button in the modal
                    let radioToSelect;
                    
                    if (cardTitle === 'Bamboo Stand') {
                        radioToSelect = document.getElementById('bamboo-stand');
                    } else if (cardTitle === 'Black Edition Stand') {
                        radioToSelect = document.getElementById('black-stand');
                    }
                    
                    // If we found a matching radio button, select it
                    if (radioToSelect && !radioToSelect.disabled) {
                        // First hide all forms
                        pledgeForms.forEach(form => {
                            form.style.display = 'none';
                        });
                        
                        radioToSelect.checked = true;
                        
                        const parentOption = radioToSelect.closest('.pledge-option');
                        pledgeOptions.forEach(option => {
                            option.classList.remove('selected');
                        });
                        parentOption.classList.add('selected');
                        
                        const pledgeForm = parentOption.querySelector('.pledge-form');
                        if (pledgeForm) {
                            pledgeForm.style.display = 'flex';
                        }
                        
                        // Scroll to the selected option
                        parentOption.scrollIntoView({
                            behavior: 'smooth',
                            block: 'center'
                        });
                    }
                }
            });
        });
    }

    console.log('Functionality initialized');
});