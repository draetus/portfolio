import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectItem } from '../../core/models/project.model';
import { ProjectService } from '../../core/services/project.service';

interface ProjectTab {
  id: string;
  label: string;
  description: string;
  projects: ProjectItem[];
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent {

  readonly tabs: ProjectTab[];
  activeTab: ProjectTab;

  constructor(projectService: ProjectService) {
    const projects = projectService.getProjects();
    const byCompany = (company: string) =>
      projects
        .filter(project => project.company === company)
        .sort((a, b) => Number(b.featured) - Number(a.featured));

    this.tabs = [
      {
        id: 'sulamerica',
        label: 'SulAmérica',
        description: 'Backend engineering on a large, highly regulated insurance and travel-insurance platform.',
        projects: byCompany('SulAmérica')
      },
      {
        id: 'palmsoft',
        label: 'PalmSoft',
        description: 'Progression from Junior Developer to Senior Developer and Tech Lead, before co-founding Controle de Acesso.',
        projects: byCompany('PalmSoft Tecnologia')
      },
      {
        id: 'personal',
        label: 'Personal Projects',
        description: 'Side projects where I explore technologies and architectures outside my day-to-day stack.',
        projects: byCompany('Personal Project')
      }
    ];
    this.activeTab = this.tabs[0];
  }

  selectTab(tab: ProjectTab): void {
    this.activeTab = tab;
  }

  onTabKeydown(event: KeyboardEvent, index: number): void {
    const offsets: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };
    const offset = offsets[event.key];
    if (offset === undefined) {
      return;
    }
    event.preventDefault();
    const next = (index + offset + this.tabs.length) % this.tabs.length;
    this.selectTab(this.tabs[next]);
    const buttons = (event.currentTarget as HTMLElement).parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    buttons?.[next]?.focus();
  }
}
