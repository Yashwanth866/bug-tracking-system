import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BugService, Bug } from '../bug.service';

@Component({
  selector: 'app-bug',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './bug.html',
  styleUrls: ['./bug.css'],
  encapsulation: ViewEncapsulation.None
})
export class BugComponent implements OnInit {

  bugs: Bug[] = [];
  loading = true;
  isProcessing = false; 

  searchText = '';
  filterStatus = 'All';

  darkMode = false;

  showToast = false;
  toastMessage = '';

  showForm = false;
  isEdit = false;

  form: Bug = {
    id: 0,
    title: '',
    description: '',
    status: 'Open',
    priority: 'Medium',
    createdAt: ''
  };

  constructor(private bugService: BugService) {}

  ngOnInit(): void {
    this.loadBugs();
  }

  loadBugs(): void {
    this.loading = true;

    this.bugService.getBugs().subscribe({
      next: (data) => {
        this.bugs = data || [];
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  get filteredBugs() {
    return this.bugs.filter(bug => {
      const matchSearch = bug.title.toLowerCase().includes(this.searchText.toLowerCase());
      const matchStatus = this.filterStatus === 'All' || bug.status === this.filterStatus;
      return matchSearch && matchStatus;
    });
  }

  toggleDark() {
    this.darkMode = !this.darkMode;
    document.body.classList.toggle('dark', this.darkMode);
  }

  showToastMsg(msg: string) {
    this.toastMessage = msg;
    this.showToast = true;
    setTimeout(() => this.showToast = false, 2000);
  }

  openForm() {
    this.showForm = true;
    this.isEdit = false;

    this.form = {
      id: 0,
      title: '',
      description: '',
      status: 'Open',
      priority: 'Medium',
      createdAt: ''
    };
  }

  closeForm() {
    this.showForm = false;

    this.form = {
      id: 0,
      title: '',
      description: '',
      status: 'Open',
      priority: 'Medium',
      createdAt: ''
    };
  }

  editBug(bug: Bug) {
    this.form = { ...bug };
    this.isEdit = true;
    this.showForm = true;
  }

  saveBug() {

    if (!this.form.title || !this.form.description) return;

    if (this.isEdit) {
      this.bugService.updateBug(this.form).subscribe({
        next: () => {
          const index = this.bugs.findIndex(b => b.id === this.form.id);
          if (index !== -1) {
            this.bugs[index] = { ...this.form };
          }

          this.showToastMsg("Bug Updated ✏️");
          this.closeForm();
        },
        error: (err) => console.error(err)
      });

    } else {
      const newBug = {
        ...this.form,
        createdAt: new Date().toISOString()
      };

      this.bugService.addBug(newBug).subscribe({
        next: (res) => {
          this.bugs.unshift({ ...res });
          this.showToastMsg("Bug Added 🚀");
          this.closeForm();
        },
        error: (err) => console.error(err)
      });
    }
  }

  deleteBug(id: number) {

  this.bugService.deleteBug(id).subscribe({
    next: () => {
      this.loadBugs(); // refresh list
      this.showToastMsg("Bug Deleted 🗑"); // optional (remove if not needed)
    },
    error: (err) => {
      console.error(err);
    }
  });

}

}