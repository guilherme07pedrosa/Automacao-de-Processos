
function myFunction() {

  const remetente = 'gcpedrosa1@gmail.com'; 
  const threads = GmailApp.search('from:' + remetente, 0, 1);
  const messages = threads[0].getMessages();
  const ultimaMensagem = messages[messages.length - 1]; 
  ultimaMensagem.forward('gcpedrosa1@gmail.com',{
  //cc: 'pedroheinzelmann@gmail.com',
 // bcc: 'assis22f@gmail.com',
});
}
