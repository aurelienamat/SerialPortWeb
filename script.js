function goIdentifier(ligne) {
  const code = ligne.slice(0, 6);
  console.log(code);
  if (code === "$GPGLL") {
    // traitement GLL
  }
}

document.getElementById("clic").onclick = async () => {
  const port = await navigator.serial.requestPort();
  await port.open({ baudRate: 4800 });

  const reader = port.readable
    .pipeThrough(new TextDecoderStream())
    .getReader();

  let buffer = "";
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;

    buffer += value;
    const lignes = buffer.split("\n");     // on découpe sur les fins de ligne
    buffer = lignes.pop();                 // le dernier morceau est peut-être incomplet : on le garde

    for (const ligne of lignes) {
      const propre = ligne.trim();         // enlève le \r de "\r\n"
      if (propre.startsWith("$")) goIdentifier(propre);
    }
  }
};