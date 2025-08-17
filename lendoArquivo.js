const fs = require('fs/promises');
const path = require('path');

async function main() {
  try {
    
    const caminho = path.join(__dirname, 'arquivo.json');

  
    const conteudo = await fs.readFile(caminho, 'utf8');
    console.log('Conteúdo bruto do arquivo:', conteudo);

    const config = JSON.parse(conteudo);
    console.log(`Banco de dados: ${config.db.host}:${config.db.port}`);

    const arquivos = await fs.readdir(__dirname);
    console.log('\ Conteúdo da pasta:');
    arquivos.forEach(a => console.log('-', a));

  } catch (err) {
    console.error(' Erro ao processar arquivos:', err.message);
  }
}

main();
