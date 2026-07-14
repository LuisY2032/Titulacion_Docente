import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { PrimeIcons } from 'primeng/api';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ToolbarModule } from 'primeng/toolbar';
import { DividerModule } from 'primeng/divider';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { BreadcrumbService } from "@layout/service/breadcrumb.service";
import { Router, ActivatedRoute } from "@angular/router";
interface MockPeriod { id: number; name: string; }
interface MockDistribution {
  id: number;
  periodId: number;
  subject: { name: string; academicPeriod: { name: string }; curriculum: { career: { name: string } } };
  workday: { name: string };
  parallel: { name: string };
  partialPermissions: any[];
}

@Component({
  standalone: true,
  selector: 'app-teacher-distribution-list',
  templateUrl: './teacher-distribution-list.component.html',
  styleUrls: ['./teacher-distribution-list.component.scss'],
  imports: [FormsModule, ToolbarModule, DividerModule, TagModule, ButtonModule, CommonModule, SelectModule]
})


export class TeacherDistributionListComponent implements OnInit {
  private readonly breadcrumbService = inject(BreadcrumbService);
  private readonly router = inject(Router)
  protected readonly PrimeIcons = PrimeIcons;
  private readonly route = inject(ActivatedRoute);

  // 2. Estado usando Signals con datos quemados
  protected schoolPeriods = signal<MockPeriod[]>([
    { id: 1, name: 'Periodo 2025-2026 (Actual)' },
    { id: 2, name: 'Periodo 2024-2025 (Anterior)' }
  ]);

  // Señal que guarda el periodo que el docente escoge en el dropdown
  protected selectedSchoolPeriod = signal<MockPeriod | null>(null);

  // 3. Base de datos simulada (Datos Quemados)
  private allDistributionsMock: MockDistribution[] = [
{
      id: 101,
      periodId: 1, 
      subject: {
        name: 'Inglés A1.1', // Nivel de inglés
        academicPeriod: { name: 'Primer Semestre' }, 
        curriculum: { career: { name: 'Desarrollo de Software' } } // Carrera
      },
      workday: { name: 'Matutina' },
      parallel: { name: 'A' },
      partialPermissions: [
        { enabled: true, partial: { name: 'Parcial 1' } },
        { enabled: false, partial: { name: 'Parcial 2' } }
      ]
    },
    {
      id: 102,
      periodId: 1, 
      subject: {
        name: 'Inglés B1', 
        academicPeriod: { name: 'Quinto Nivel' }, // Malla antigua
        curriculum: { career: { name: 'Marketing Digital' } } 
      },
      workday: { name: 'Nocturna' },
      parallel: { name: 'B' },
      partialPermissions: [
        { enabled: true, partial: { name: 'Parcial 1' } },
        { enabled: true, partial: { name: 'Parcial 2' } }
      ]
    }
  ];

  // 4. EL PODER DE COMPUTED: Genera la lista automáticamente basado en el periodo seleccionado
  protected teacherDistributions = computed(() => {
    const currentPeriod = this.selectedSchoolPeriod();
    if (!currentPeriod) return [];

    // Filtramos la base de datos simulada por el ID del periodo escogido
    return this.allDistributionsMock.filter(dist => dist.periodId === currentPeriod.id);
  });

  // Simulamos la info del docente autenticado para la vista
  protected mockTeacherInfo = { name: 'Juan', lastname: 'Pérez' };

  constructor() {
      this.breadcrumbService.setItems([
        { label: 'Docente' },
        { label: 'Distribución Académica' }
      ]);
  }
  ngOnInit(): void {
    this.selectedSchoolPeriod.set(this.schoolPeriods()[0]);
  }

  redirectTeacherDistributionGrades(item: MockDistribution) {
    console.log('Botón clickeado. Materia:', item.subject.name);

    // Navegación absoluta directa, asumiendo la estructura de tus archivos de rutas.
    // Asegúrate de que '/main/admin/teacher/teacher-distributions/grades' es la URL que esperas ver en tu navegador.
    this.router.navigate(['/main/admin/teacher/grades'], {
      queryParams: { distributionId: item.id }
    });
  }
}