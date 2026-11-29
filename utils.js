/**
 * Utility Functions
 * ORBITALY Platform
 */

const Utils = {
  /**
   * Format date to Arabic
   */
  formatDateArabic(date) {
    const d = new Date(date);
    const dayName = CONSTANTS.DAYS_AR[d.getDay()];
    const monthName = CONSTANTS.MONTHS_AR[d.getMonth()];
    return `${dayName}، ${d.getDate()} ${monthName} ${d.getFullYear()}`;
  },

  /**
   * Format time
   */
  formatTime(date) {
    const d = new Date(date);
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  },

  /**
   * Get time ago in Arabic
   */
  timeAgo(date) {
    const now = new Date();
    const diff = now - new Date(date);
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `منذ ${days} ${days === 1 ? 'يوم' : 'أيام'}`;
    if (hours > 0) return `منذ ${hours} ${hours === 1 ? 'ساعة' : 'ساعات'}`;
    if (minutes > 0) return `منذ ${minutes} ${minutes === 1 ? 'دقيقة' : 'دقائق'}`;
    return 'الآن';
  },

  /**
   * Format number with commas
   */
  formatNumber(num) {
    return num.toLocaleString('ar-EG');
  },

  /**
   * Check if student type is private
   */
  isPrivateType(type) {
    return type === 'private' || type === 'home';
  },

  /**
   * Calculate attendance percentage
   */
  calculateAttendance(sessions, totalSessions = 8) {
    const attended = Object.values(sessions || {}).filter(s => s === true).length;
    return Math.round((attended / totalSessions) * 100);
  },

  /**
   * Get current academic month
   */
  getCurrentMonth() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    return `${year}_${String(month).padStart(2, '0')}`;
  },

  /**
   * Get academic year from month key
   */
  getAcademicYear(monthKey) {
    const [year, month] = monthKey.split('_').map(Number);
    if (month >= 8) {
      return `${year}-${year + 1}`;
    } else {
      return `${year - 1}-${year}`;
    }
  },

  /**
   * Generate unique ID
   */
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  },

  /**
   * Validate phone number
   */
  validatePhone(phone) {
    return /^01[0-2,5]{1}[0-9]{8}$/.test(phone);
  },

  /**
   * Validate email
   */
  validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  },

  /**
   * Get file extension
   */
  getFileExtension(filename) {
    return filename.split('.').pop().toLowerCase();
  },

  /**
   * Check if file is image
   */
  isImageFile(filename) {
    const ext = this.getFileExtension(filename);
    return ['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext);
  },

  /**
   * Check if file is PDF
   */
  isPDFFile(filename) {
    return this.getFileExtension(filename) === 'pdf';
  },

  /**
   * Format file size
   */
  formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  },

  /**
   * Show toast notification
   */
  showToast(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
      success: 'check-circle',
      error: 'times-circle',
      info: 'info-circle',
      warning: 'exclamation-triangle'
    };

    toast.innerHTML = `
      <i class="fas fa-${icons[type] || 'info-circle'}"></i>
      <span>${message}</span>
    `;

    container.appendChild(toast);
    setTimeout(() => toast.remove(), duration);
  },

  /**
   * Show loading spinner
   */
  showLoading(container) {
    const spinner = document.createElement('div');
    spinner.className = 'loading-spinner';
    spinner.innerHTML = `
      <div style="text-align:center">
        <div class="spinner" style="margin:0 auto 12px"></div>
        <div>جاري التحميل...</div>
      </div>
    `;
    container.innerHTML = '';
    container.appendChild(spinner);
  },

  /**
   * Debounce function
   */
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  /**
   * Copy to clipboard
   */
  async copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      this.showToast('تم النسخ بنجاح', 'success');
      return true;
    } catch (err) {
      this.showToast('فشل النسخ', 'error');
      return false;
    }
  },

  /**
   * Download file
   */
  downloadFile(content, filename, type = 'text/plain') {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  /**
   * Print element
   */
  printElement(elementId) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write('<html><head><title>Print</title>');
    printWindow.document.write('<link rel="stylesheet" href="style.css">');
    printWindow.document.write('</head><body>');
    printWindow.document.write(element.innerHTML);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.print();
  },

  /**
   * Check if student was registered in month
   */
  wasStudentRegisteredInMonth(student, monthKey) {
    if (!student.joinDate) return true; // Old students
    
    const joinDate = new Date(student.joinDate);
    const [year, month] = monthKey.split('_').map(Number);
    const monthDate = new Date(year, month - 1, 1);
    
    return joinDate <= monthDate;
  }
};

// Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Utils;
}
