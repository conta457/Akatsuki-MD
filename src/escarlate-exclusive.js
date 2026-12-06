import {randomInt} from 'node:crypto';
export function addExclusive({add,commands,config}){
 const p=config.prefix;
 if(commands.has('missaoaventura'))throw Error('Comando repetido: missaoaventura');
 add('missaoaventura','fun',"Sortear desafio criativo para o grupo",c=>{return c.reply(['Crie o nome de uma cidade fantástica.','Invente uma história usando três palavras.','Descreva um personagem com um poder engraçado.','Desenhe um símbolo para a sua equipe.'][randomInt(4)]);});
 if(commands.has('nomedeaventura'))throw Error('Comando repetido: nomedeaventura');
 add('nomedeaventura','fun',"Gerar título de aventura fictícia",c=>{const a=['O segredo','A lenda','O mapa','O mistério'],b=['da floresta','do farol','das estrelas','da montanha'];return c.reply(`${a[randomInt(a.length)]} ${b[randomInt(b.length)]}`);});
 if(commands.has('dadosduplos'))throw Error('Comando repetido: dadosduplos');
 add('dadosduplos','fun',"Sortear dois dados, sem apostas",c=>{const a=randomInt(1,7),b=randomInt(1,7);return c.reply(`🎲 ${a} + ${b} = ${a+b}`);});
}
