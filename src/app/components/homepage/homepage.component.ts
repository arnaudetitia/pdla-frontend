import { Component, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { Router, RouterLink } from '@angular/router';
import { LobbyPartieComponent } from './lobby-partie.component/lobby-partie.component';
import { PartieStore } from '../../stores/partie.store';
import { tap } from 'rxjs';
import { EquipeStore } from '../../stores/equipe.store';
import { HealthStore } from '../../stores/health.store';

@Component({
  selector: 'app-homepage.component',
  imports: [MatButtonModule, RouterLink],
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.scss',
})
export class HomepageComponent implements OnInit {
  lobbyPartieDialog = inject(MatDialog);

  backendAwake = signal<boolean>(false);

  constructor(
    private partieStore: PartieStore,
    private equipeStore: EquipeStore,
    private healthStore: HealthStore,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.healthStore.backendAwake$
      .pipe(
        tap((isAwake) => {
          this.backendAwake.set(isAwake);
        }),
      )
      .subscribe();
  }

  openLobby() {
    const dialogRef = this.lobbyPartieDialog.open(LobbyPartieComponent, {
      width: '75vw',
      disableClose: true,
    });

    dialogRef
      .afterClosed()
      .pipe(
        tap((partieData) => {
          this.partieStore.setIdCurrentPartie(partieData.idPartie);
          this.equipeStore.initScores(partieData.equipes);
          this.router.navigate(['partie']);
        }),
      )
      .subscribe();
  }
}
