const teclas =[
{classe: '.tecla_pom', som: '#som_tecla_pom'},
{classe: '.tecla_clap', som: '#som_tecla_clap'},
{classe: '.tecla_tim', som: '#som_tecla_tim'},
{classe: '.tecla_tom', som: '#som_tecla_tom'},
{classe: '.tecla_puff', som: '#som_tecla_puff'},
{classe: '.tecla_splash', som: '#som_tecla_splash'},
{classe: '.tecla_psh', som: '#som_tecla_psh'},
{classe: '.tecla_toim', som: '#som_tecla_toim'},
{classe: '.tecla_tic', som: '#som_tecla_tic'},
]

teclas.forEach(({classe, som}) => {
  const tecla = document.querySelector(classe);
  const audio = document.querySelector(som)

  if(tecla && audio){
    tecla.addEventListener('click', () => audio.play());
  }
})
