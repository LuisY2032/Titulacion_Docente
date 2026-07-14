import {Routes} from '@angular/router';
import {MY_ROUTES} from '@routes';
import {
    CareerListComponent
} from "@modules/admin/work-flows/career/components/career-list/career-list.component";
import {CareerFormComponent} from "@modules/admin/work-flows/career/components/career-form/career-form.component";
import { TeacherDistributionListComponent } from './work-flows/career/teacher/teacher-distribution/teacher-distribution-list.component/teacher-distribution-list.component';
import { GradeListComponent } from './work-flows/career/teacher/teacher-distribution/grade-list/grade-list.component';

export default [
    {
        path: MY_ROUTES.adminPages.user.base,
        title: 'Listado de Carreras',
        loadComponent: () => CareerListComponent
    },
    {
        path: MY_ROUTES.adminPages.user.form.base + '/:id',
        title: 'Formulario de Carrera',
        loadComponent: () => CareerFormComponent
    },
    {
        path: 'teacher',
        children: [
            {
                path: '', 
                title: 'Distribución Académica',
                loadComponent: () => TeacherDistributionListComponent,
                data: { breadcrumb: 'Distribución Académica' }
            },
            {
                path: 'grades', 
                title: 'Calificaciones',
                loadComponent: () => GradeListComponent,
                data: { breadcrumb: 'Calificaciones' }
            }
        ]
    }
] as Routes;
