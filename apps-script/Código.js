const CONFIG = {
  remetenteSetor: 'gcpedrosa1@gmail.com',
  destinatario: 'gcpedrosa1@gmail.com',
  cc: 'pedroheinzelmann@gmail.com',
  bcc: 'assis22f@gmail.com',
  rotulo: 'Processado'
};

function processarEmailsDoSetor() {
  const rotulo = GmailApp.getUserLabelByName(CONFIG.rotulo) ||
                 GmailApp.createLabel(CONFIG.rotulo);

  const threads = GmailApp.search(
    'in:inbox from:' + CONFIG.remetenteSetor + ' -label:' + CONFIG.rotulo
  );

  threads.forEach(function (thread) {
    const msgs = thread.getMessages();
    const ultima = msgs[msgs.length - 1];

    ultima.forward(CONFIG.destinatario, { cc: CONFIG.cc, bcc: CONFIG.bcc });
    ultima.reply(
      'Recebemos sua comunicação e ela está sendo tratada internamente. ' +
      'Responderemos assim que possível.'
    );

    thread.addLabel(rotulo);
    thread.moveToArchive();
  });
}
