import { AfterViewInit, Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements AfterViewInit {
  constructor(private router: Router) { }
  ngAfterViewInit() {
    const video = document.querySelector('video');
    if (video) {
      video.muted = true;
      video.play().catch(() => console.warn('Autoplay bloqueado pelo navegador.'));

      video.addEventListener('loadeddata', () => {
        video.classList.add('fade-in-video');
      });
    }
  }

  confirmarPresenca() {
    const mensagem = encodeURIComponent(
      'Oi! Confirmo minha presença no Chá de Casa Nova 💕'
    );
    const telefone = '5511969308027'; // Substitua pelo seu número com DDI e DDD
    window.open(`https://wa.me/${telefone}?text=${mensagem}`, '_blank');
  }

  abrirListaPresentes() {
    // Futuro: redirecionar para a rota /presentes
    this.router.navigate(['/lista-presentes']);
  }

}
