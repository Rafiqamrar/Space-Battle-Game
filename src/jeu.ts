const term = require('terminal-kit').terminal;



/*term.green('Choisis une option :\n');
term.singleColumnMenu(
    ['Option 1', 'Option 2', 'Option 3', 'Quitter','khtek'],
  function(error, response) {
    term('\nTu as choisi: ').bold.yellow(response.selectedText + '\n');
    if (response.selectedText === 'Quitter') {
      term.red('Au revoir !\n');
      process.exit();
    }
  }
);
*/


term.clear();
term.moveTo(23, 25);
term.green('Zone principale');

term.moveTo(46, 46);
term.bgBlack.green('Fenêtre flottante');
