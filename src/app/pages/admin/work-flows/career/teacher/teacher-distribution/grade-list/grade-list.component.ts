import { Component, OnInit, effect, signal } from '@angular/core';
import { Button } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { InputText } from 'primeng/inputtext';
import { InputGroup } from 'primeng/inputgroup';
import { Paginator, PaginatorState } from 'primeng/paginator';
import { Tooltip } from 'primeng/tooltip';
import { MenuItem } from 'primeng/api';
import { ButtonActionComponent } from '@utils/components/button-action/button-action.component';
import { CustomIcons } from '@utils/icons/custom-icons';
import { DialogModule } from 'primeng/dialog';
import { GradeFormComponent } from '../grade-form/grade-form.component';

export interface StudentInterface {
    id: number;
    identification: string;
    fullName: string;

    grade1?: number;
    grade2?: number;
    attendance?: number;

    email: string;
    phone: string;
    career: string;
    isEnabled: boolean;
}

@Component({
  selector: 'app-grade-list',
  standalone: true,
  imports: [
    Button,
    TableModule,
    InputText,
    InputGroup,
    Paginator,
    Tooltip,
    ButtonActionComponent,
    DialogModule,
    GradeFormComponent
  ],
  templateUrl: './grade-list.component.html'
})
export class GradeListComponent implements OnInit {

  protected readonly CustomIcons = CustomIcons;

  protected items = signal<StudentInterface[]>([]);
  protected search = signal('');

  protected pagination = signal({
    page: 1,
    limit: 10,
    totalItems: 0
  });

  protected buttonActions = signal<MenuItem[]>([]);
  protected isButtonActionsEnabled = false;
  protected visibleGradeModal = false;

protected selectedStudent = signal<StudentInterface | null>(null);

protected readOnly = false;

  ngOnInit(): void {
    this.loadStudents();

    effect(() => {
      const text = this.search().toLowerCase();

      const filtered = this.students.filter(student =>
        student.fullName.toLowerCase().includes(text) ||
        student.identification.includes(text) ||
        student.email.toLowerCase().includes(text)
      );

      this.items.set(filtered);

      this.pagination.update(p => ({
        ...p,
        totalItems: filtered.length
      }));
    });
  }

  private students: StudentInterface[] = [
{
id:1,
identification:'1723456789',
fullName:'Juan Pérez',
grade1:4.80,
grade2:4.50,
attendance:95,
email:'juan@espe.edu.ec',
phone:'099111111',
career:'Software',
isEnabled:true
},
{
id:2,
identification:'1712345678',
fullName:'María López',
grade1:5,
grade2:4.90,
attendance:100,
email:'maria@espe.edu.ec',
phone:'098888888',
career:'TI',
isEnabled:true
},
{
id:3,
identification:'1709876543',
fullName:'Carlos Andrade',
grade1:3.80,
grade2:4.10,
attendance:92,
email:'carlos@espe.edu.ec',
phone:'097777777',
career:'Redes',
isEnabled:true
}
];

  loadStudents() {
    this.items.set(this.students);

    this.pagination.update(p => ({
      ...p,
      totalItems: this.students.length
    }));
  }

  onSearchInput(event: Event) {
    this.search.set((event.target as HTMLInputElement).value);
  }

  goToEdit(student: StudentInterface){

    this.selectedStudent.set(student);

    this.readOnly = false;

    this.visibleGradeModal = true;

}

  goToView(student: StudentInterface){

    this.selectedStudent.set(student);

    this.readOnly = true;

    this.visibleGradeModal = true;

}

  onSelect({ item }: { item: StudentInterface; index: number }) {

    this.isButtonActionsEnabled = true;

    this.buttonActions.set([
{
label:'Ver',
icon:'pi pi-eye',
command:()=>this.goToView(item)
},
{
label:'Editar',
icon:'pi pi-pencil',
command:()=>this.goToEdit(item)
}
]);
  }

  onPageChange(event: PaginatorState) {
    console.log(event);
  }

}