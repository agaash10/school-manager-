# 🎓 School Work Manager

A modern, responsive web application designed to help students organize and manage their assignments across multiple classes. Built with vanilla HTML, CSS, and JavaScript, this project demonstrates clean code practices and practical problem-solving skills.

## ✨ Features

### 📚 Class Management
- **Customizable Classes**: Manage up to 5 classes with personalized names
- **Class Navigation**: Easy switching between individual classes or view all assignments
- **Color-coded Organization**: Visual distinction between different classes

### 📝 Assignment Tracking
- **Complete Assignment Details**: Add titles, due dates, priorities, and descriptions
- **Smart Due Date Indicators**: Visual alerts for overdue, due today, and upcoming assignments
- **Priority Levels**: Organize tasks by High, Medium, or Low priority
- **Progress Tracking**: Mark assignments as complete or pending

### 🎯 Advanced Organization
- **Multiple Sort Options**: Sort by due date, priority, class, or creation date
- **Flexible Filtering**: Show/hide completed assignments, filter by specific classes
- **Real-time Statistics**: Dashboard showing total, completed, and pending tasks
- **Search and Filter**: Quickly find specific assignments

### 💾 Data Persistence
- **Local Storage**: All data saved automatically in your browser
- **Session Persistence**: Your assignments and settings persist between visits
- **No Server Required**: Runs entirely in the browser

### 📱 Modern Design
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Clean UI/UX**: Intuitive interface with smooth animations
- **Accessibility**: Keyboard navigation and screen reader friendly
- **Modern Styling**: Beautiful gradients, shadows, and hover effects

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software required!

### Installation
1. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/school-work-manager.git
   ```

2. Navigate to the project directory:
   ```bash
   cd school-work-manager
   ```

3. Open `index.html` in your web browser, or start a local server:
   ```bash
   # Using Python 3
   python3 -m http.server 8080
   
   # Using Node.js (if you have it installed)
   npx serve .
   ```

4. Visit `http://localhost:8080` in your browser

## 📖 How to Use

### Setting Up Your Classes
1. **Customize Class Names**: Use the "Customize Your Classes" section to rename your 5 classes
2. **Save Changes**: Click "Save Class Names" to update the navigation

### Managing Assignments
1. **Add New Assignment**: Fill out the form with assignment details
2. **Set Due Date**: Choose when the assignment is due
3. **Select Priority**: Choose High, Medium, or Low priority
4. **Add Description**: Optional detailed description of the assignment

### Organizing Your Work
1. **Filter by Class**: Click on class tabs to view specific class assignments
2. **Sort Assignments**: Use the dropdown to sort by different criteria
3. **Track Progress**: Mark assignments complete as you finish them
4. **Monitor Statistics**: Check your progress in the header dashboard

## 🛠️ Technical Details

### Built With
- **HTML5**: Semantic markup and modern web standards
- **CSS3**: Flexbox, Grid, animations, and responsive design
- **Vanilla JavaScript**: ES6+ features, classes, and modern APIs
- **Font Awesome**: Beautiful icons throughout the interface
- **Local Storage API**: Client-side data persistence

### Key Technical Features
- **Object-Oriented JavaScript**: Clean class-based architecture
- **Responsive Design**: Mobile-first CSS with media queries
- **Local Storage Integration**: Automatic data saving and loading
- **Modal System**: Clean editing interface for assignments
- **Event-Driven Architecture**: Efficient event handling and DOM manipulation
- **CSS Animations**: Smooth transitions and user feedback

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📁 Project Structure

```
school-work-manager/
├── index.html          # Main HTML structure
├── styles.css          # All styling and responsive design
├── script.js           # JavaScript functionality and logic
└── README.md           # Project documentation
```

## 🎨 Customization

### Changing Colors
Edit the CSS variables in `styles.css`:
```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  /* Add your custom colors */
}
```

### Adding More Classes
Modify the `classNames` object in `script.js` and update the HTML navigation accordingly.

### Custom Features
The modular JavaScript architecture makes it easy to add new features like:
- Export assignments to PDF
- Email reminders
- Calendar integration
- Grade tracking

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙋‍♂️ Support

If you have any questions or run into issues:
- Open an issue on GitHub
- Check the browser console for any error messages
- Ensure you're using a modern web browser

## 🚀 Future Enhancements

- [ ] Dark mode toggle
- [ ] Export assignments to CSV/PDF
- [ ] Calendar view integration
- [ ] Email notifications for due dates
- [ ] Grade tracking and GPA calculation
- [ ] Cloud sync capabilities
- [ ] Mobile app version

---

**Made with ❤️ for students everywhere**

*This project serves as both a practical tool for academic organization and a demonstration of modern web development skills using vanilla JavaScript, CSS3, and HTML5.*
