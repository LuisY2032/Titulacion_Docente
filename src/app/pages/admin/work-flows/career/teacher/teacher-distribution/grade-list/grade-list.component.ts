import { Component, inject } from '@angular/core';
import { Router } from "@angular/router";
import { BreadcrumbService } from "@layout/service/breadcrumb.service";

@Component({
    standalone: true,
    selector: 'app-grade-list-component',
    imports: [],
    templateUrl: './grade-list.component.html',
    styleUrl: './grade-list.component.scss'
})
export class GradeListComponent {
    private readonly breadcrumbService = inject(BreadcrumbService);
    private readonly router = inject(Router);


    constructor() {

        this.breadcrumbService.setItems([
            { label: 'Docente' },
            {
                label: 'Distribución Académica',
                routerLink: '/main/admin/teacher' // Esto hará que la miga sea clickeable
            },
            { label: 'Calificaciones' }
        ]);

    }
    ngOnInit(): void {
    }
}