  const markdownInput = document.getElementById("markdown-input");
const htmlOutput = document.getElementById("html-output");
const preview = document.getElementById("preview");

function convertMarkdown(){
  let updater = "";
  const markdownText = markdownInput.value;
  const regex = /^(#{1,6})\s+(.+)$/gm;
   const headingsConverter = markdownText.replace(regex, (_,hashes,text)=>{
     const level = hashes.length;
       const converted = `<h${level}>${text}</h${level}>`;
       return converted
   });//headers
   updater = headingsConverter;
     updater  = updater.replace(/(\*\*|__)(.+?)\1/g, `<strong>$2</strong>`);//bold texts

   updater = updater.replace(/(\*|_)(.+?)\1/g, `<em>$2</em>`);//italic
   
  updater  = updater.replace(/\!\[(.+?)\]\((.+?)\)/g, `<img alt="$1" src="$2">`);//images
  
   updater = updater.replace(/\[(.+?)\]\((.+?)\)/g, `<a href="$2">$1</a>`);//links
  
   updater = updater.replace(/^>\s(.+)$/gm,`<blockquote>$1</blockquote>`);//blockquotes

 // Code Blocks (Triple Backticks)
  // Matches text between ``` and ``` across multiple lines
  updater = updater.replace(/```([\s\S]+?)```/g, '<pre><code>$1</code></pre>');

   // Horizontal Rules
  // Matches --- or *** on a new line
  updater = updater.replace(/^(?:---|\*\*\*)$/gm, '<hr>');

  // Unordered Lists (- item or * item)
  // Finds lines starting with - or * and wraps them in <li>
  updater = updater.replace(/^[*-]\s+(.+)$/gm, '<li>$1</li>');

  // Ordered Lists (1. item)
  updater = updater.replace(/^\d+\.\s+(.+)$/gm, '<li>$1</li>');

  // Inline Code (Single Backtick)
  updater = updater.replace(/`(.+?)`/g, '<code>$1</code>');
 updater = updater.replace(/\n\s*\n/g, '</p><p>');
 // Single Line Breaks: Convert remaining single newlines to <br>
  updater = updater.replace(/\n/g, '<br>');



   return updater
}


markdownInput.addEventListener("input", () => htmlOutput.textContent = convertMarkdown());

markdownInput.addEventListener("input", () => preview.innerHTML = convertMarkdown())


