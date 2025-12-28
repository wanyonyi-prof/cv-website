// script.js

document.addEventListener('DOMContentLoaded', function() {
    // Initialize
    initCV();
    
    // Set current year
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Check for saved theme or system preference
    const savedTheme = localStorage.getItem('theme') || 
                      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    
    // Apply theme
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
    
    function updateThemeIcon(theme) {
        themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
    
    // Download PDF functionality
    const downloadPdfBtn = document.getElementById('download-pdf');
    const printBtn = document.getElementById('print-cv');
    const downloadLink = document.getElementById('download-link');
    const printLink = document.getElementById('print-link');
    const modal = document.getElementById('download-modal');
    const closeModal = document.querySelector('.close-modal');
    const downloadA4 = document.getElementById('download-a4');
    const downloadLetter = document.getElementById('download-letter');
    const downloadWeb = document.getElementById('download-web');
    
    // Open modal when download button is clicked
    downloadPdfBtn.addEventListener('click', () => {
        modal.style.display = 'block';
    });
    
    downloadLink.addEventListener('click', (e) => {
        e.preventDefault();
        modal.style.display = 'block';
    });
    
    // Close modal
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Print functionality
    printBtn.addEventListener('click', printCV);
    printLink.addEventListener('click', (e) => {
        e.preventDefault();
        printCV();
    });
    
    // Download as A4 PDF
    downloadA4.addEventListener('click', () => {
        generatePDF('a4');
        modal.style.display = 'none';
    });
    
    // Download as Letter PDF
    downloadLetter.addEventListener('click', () => {
        generatePDF('letter');
        modal.style.display = 'none';
    });
    
    // Download as Web Version
    downloadWeb.addEventListener('click', () => {
        downloadWebVersion();
        modal.style.display = 'none';
    });
    
    // Generate PDF function
    function generatePDF(format) {
        const element = document.getElementById('cv-container');
        const options = {
            margin: [15, 15, 15, 15],
            filename: `Hannington_Wanyonyi_CV_${format.toUpperCase()}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { 
                scale: 2,
                useCORS: true,
                logging: false,
                backgroundColor: '#ffffff'
            },
            jsPDF: { 
                unit: 'mm', 
                format: format,
                orientation: 'portrait'
            },
            pagebreak: { mode: ['css', 'legacy'] }
        };
        
        // Show loading state
        const originalText = downloadPdfBtn.innerHTML;
        downloadPdfBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
        downloadPdfBtn.disabled = true;
        
        // Generate PDF
        html2pdf().set(options).from(element).save().then(() => {
            // Restore button state
            downloadPdfBtn.innerHTML = originalText;
            downloadPdfBtn.disabled = false;
            
            // Show success message
            showNotification('PDF downloaded successfully!', 'success');
        }).catch((error) => {
            console.error('PDF generation error:', error);
            downloadPdfBtn.innerHTML = originalText;
            downloadPdfBtn.disabled = false;
            showNotification('Error generating PDF. Please try again.', 'error');
        });
    }
    
    // Print CV function
    function printCV() {
        // Store current theme
        const currentTheme = document.documentElement.getAttribute('data-theme');
        
        // Switch to light theme for printing
        document.documentElement.setAttribute('data-theme', 'light');
        
        // Wait a moment for theme change, then print
        setTimeout(() => {
            window.print();
            
            // Restore theme after printing
            setTimeout(() => {
                document.documentElement.setAttribute('data-theme', currentTheme);
            }, 100);
        }, 100);
    }
    
    // Download Web Version (HTML file)
    function downloadWebVersion() {
        const content = document.documentElement.outerHTML;
        const blob = new Blob([content], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        
        a.href = url;
        a.download = 'Hannington_Wanyonyi_CV.html';
        document.body.appendChild(a);
        a.click();
        
        setTimeout(() => {
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            showNotification('HTML file downloaded!', 'success');
        }, 100);
    }
    
    // Show notification
    function showNotification(message, type) {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            background: ${type === 'success' ? '#4CAF50' : '#f44336'};
            color: white;
            border-radius: 8px;
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 10000;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                notification.remove();
                style.remove();
            }, 300);
        }, 3000);
    }
    
    // Initialize CV with animations
    function initCV() {
        // Add animation to sections
        const sections = document.querySelectorAll('.section');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });
        
        sections.forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(20px)';
            section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(section);
        });
        
        // Add hover effects to skill tags
        const skillTags = document.querySelectorAll('.skill-tag');
        skillTags.forEach(tag => {
            tag.addEventListener('mouseenter', () => {
                tag.style.transform = 'translateY(-3px) scale(1.05)';
            });
            
            tag.addEventListener('mouseleave', () => {
                tag.style.transform = 'translateY(0) scale(1)';
            });
        });
        
        // Add keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Ctrl+P or Cmd+P for print
            if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
                e.preventDefault();
                printCV();
            }
            
            // Ctrl+D or Cmd+D for download modal
            if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
                e.preventDefault();
                modal.style.display = 'block';
            }
            
            // Escape to close modal
            if (e.key === 'Escape' && modal.style.display === 'block') {
                modal.style.display = 'none';
            }
        });
    }
    
    // Add print styles dynamically
    const printStyles = `
        @media print {
            @page {
                margin: 15mm;
            }
            
            body {
                font-size: 11pt !important;
                line-height: 1.4 !important;
            }
            
            .section {
                margin-bottom: 12pt !important;
                padding: 10pt !important;
                break-inside: avoid !important;
            }
            
            .hero-name {
                font-size: 22pt !important;
            }
            
            .hero-title {
                font-size: 12pt !important;
            }
            
            .contact-info {
                font-size: 9pt !important;
            }
            
            .skills-list {
                gap: 4px !important;
            }
            
            .skill-tag {
                padding: 3px 8px !important;
                font-size: 8pt !important;
            }
            
            .vision-points {
                gap: 8px !important;
            }
            
            .vision-point {
                padding: 8px !important;
                font-size: 9pt !important;
            }
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = printStyles;
    document.head.appendChild(styleSheet);
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});