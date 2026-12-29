/* Turns the site's short maths notation into LaTeX, which KaTeX then draws.
   Lessons write [[a|b]] for fractions, √(…) for roots, \matrix{a|b;c|d}, and Unicode signs such as − × ≤ ² ₙ. */
const mathToTeX = (() => {
  const SUPER = Object.fromEntries([...'⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿᵐᵏᵗᵇ'].map((c, i) => [c, [...'0123456789+-nmktb'][i]]));
  const SUB = Object.fromEntries([...'₀₁₂₃₄₅₆₇₈₉₊₋ₙₐᵢ'].map((c, i) => [c, [...'0123456789+-nai'][i]]));
  const SIGNS = { '−': '-', '×': '\\times ', '÷': '\\div ', '·': '\\cdot ', '∗': '*', '½': '\\tfrac{1}{2}', '′': "'", '″': "''", '\u00a0': ' ' };
  const FUNCTIONS = new Set(['sin', 'cos', 'tan', 'sec', 'log', 'ln', 'lim', 'det', 'gcd', 'max']);
  const NAMED = new Set(['sen', 'mcd', 'pgcd', 'mcm', 'ppcm', 'lcm']);
  // Letters written side by side that mean a product or a named figure, not a word.
  const PRODUCTS = new Set(('ax ab bx ac ah fg dy dx dt ba lw ka kb ABC BC DEF bh mx Pe rt xy CA CB ACB AB Ce ky kt dN kN ma xx rS ad bc ' +
    'by cx BA kT Av nv ap bd kn bi di ai be ec kx ar Bx mn dA dr ss uv dv xe bcd abc').split(' '));
  const LETTER = "A-Za-z\u00c0-\u00d6\u00d8-\u00f6\u00f8-\u017f\u0600-\u06ff";

  /** √ takes the bracket, fraction, number or letter after it. */
  function roots(s) {
    for (let at; (at = s.search(/[√∛]/)) >= 0;) {
      const command = s[at] === '∛' ? '\\sqrt[3]' : '\\sqrt';
      const rest = s.slice(at + 1).trimStart();
      let body = '', length = 0;
      if (rest[0] === '(') {
        let depth = 0;
        for (length = 0; length < rest.length; length++) {
          if (rest[length] === '(') depth++;
          if (rest[length] === ')' && --depth === 0) break;
        }
        body = rest.slice(1, length++);
      } else {
        body = (rest.match(/^(?:\d+(?:\.\d+)?|\\[a-z]+|\S)/) || [''])[0];
        length = body.length;
      }
      s = s.slice(0, at) + command + '{' + roots(body) + '}' + rest.slice(length);
    }
    return s;
  }

  /** |x| as a matched pair, so that |−3| keeps its sign close to the number. */
  function bars(s) {
    s = s.replace(/\bP\(([^|()]*)\|([^|()]*)\)/g, 'P($1\\mid $2)');
    let open = 0;
    const out = s.replace(/\|/g, (_, at) => {
      const before = s.slice(0, at).trimEnd();
      if (!open || /[-+=<>≤≥≈({]$|\\(?:times|cdot|div)$/.test(before)) { open++; return '\\lvert '; }
      open--;
      return '\\rvert ';
    });
    return open ? s : out;
  }

  function words(s, keep) {
    const text = value => keep('\\text{' + value + '}');
    // A single-letter unit after a number: 5 m, 60 s.
    s = s.replace(new RegExp(`(\\d)(?:\\\\ | )([mshLgBC])(?![${LETTER}(])`, 'g'), (_, digit, unit) => digit + text(' ' + unit));
    const word = `(?:[${LETTER}]’)?[${LETTER}]{2,}`;
    return s.replace(new RegExp(`(\\\\[A-Za-z]+)|( *)(${word}(?: +(?:[àa] +)?${word})*(?: +[aà](?= +[A-Z](?![a-z])))?)( *)`, 'g'), (all, command, before, run, after, offset, whole) => {
      if (command) return all;
      const parts = run.split(/ +/);
      // Operators bring their own spacing, so a word next to one needs no extra space.
      const operator = /[-+=<>≤≥≈≡≠×÷−±·→⇒:,.]/;
      if (operator.test(whole.slice(0, offset).slice(-1))) before = '';
      if (operator.test(whole[offset + all.length] || '')) after = '';
      const isMaths = part => FUNCTIONS.has(part) || NAMED.has(part) || PRODUCTS.has(part);
      let out = '', prose = '';
      const flush = trailing => { if (prose) out += text(prose + trailing); prose = ''; };
      parts.forEach((part, i) => {
        // "rotation by θ" is a word, "ax + by" is a product, and "sin a cos b" has a variable.
        const variable = part === 'a' && i > 0 && isMaths(parts[i - 1]);
        if (variable || (isMaths(part) && !(part === 'by' && prose))) {
          flush(' ');
          out += FUNCTIONS.has(part) ? '\\' + part + ' ' : NAMED.has(part) ? `\\operatorname{${part}} ` : part + ' ';
        } else prose += (prose || i || before ? ' ' : '') + part;
      });
      flush(after ? ' ' : '');
      return out;
    });
  }

  function convert(source) {
    const kept = [];
    const keep = tex => { kept.push(tex); return `\u0001${kept.length - 1}\u0002`; };
    let s = String(source).replace(/[\u2066-\u2069]/g, '');
    s = s.replace(/\\text\{([^}]*)\}/g, (_, value) => keep(`\\text{${value}}`));
    s = s.replace(/\\matrix\{([^{}]+)\}/g, (_, cells) => keep('\\begin{bmatrix}') +
      cells.split(';').map(row => row.split('|').join(' & ')).join(' ' + keep('\\\\') + ' ') + keep('\\end{bmatrix}'));
    s = s.replace(/ {3,}/g, () => keep(' \\quad ')).replace(/ {2}/g, () => keep('\\ '));
    s = s.replace(/\s*\(mod ([^()]*)\)/g, ' \\pmod{$1}');
    s = s.replace(/\b([xy])-axis\b/g, (_, axis) => axis + keep('\\text{-axis}'));
    s = s.replace(/∫([^∫=]*?) d([a-z])(?![a-z])/g, (_, body, x) => `∫${body}` + keep(`\\,d${x}`));
    s = s.replace(/Σ ?/g, '\\sum ');
    s = s.replace(/(\d),(?=\d{3}(?!\d))/g, '$1{,}');
    s = s.replace(/\\(sen|mcd|pgcd)(?![a-z])/g, (_, name) => keep(`\\operatorname{${name}}`) + ' ');
    s = s.replace(/\blim \(([^()→]*)→([^()]*)\)/g, (_, x, to) => `\\lim_{${x.trim()} \\to ${to.trim()}} `);
    s = s.replace(new RegExp(`_([${LETTER}]{2,})`, 'g'), (_, name) => `_{${keep('\\text{' + name + '}')}}`);
    s = s.replace(/([xyXY])\u0304/g, '\\bar{$1}').replace(/ȳ/g, '\\bar{y}').replace(/ŷ/g, '\\hat{y}');
    s = words(s, keep);
    s = s.replace(/\[\[(.+?)\|(.+?)\]\]/g, '\\dfrac{$1}{$2}');
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿᵐᵏᵗᵇ]+/g, run => '^{' + [...run].map(c => SUPER[c]).join('') + '}');
    s = s.replace(/[₀₁₂₃₄₅₆₇₈₉₊₋ₙₐᵢ]+/g, run => '_{' + [...run].map(c => SUB[c]).join('') + '}');
    s = s.replace(/[−×÷·∗½′″\u00a0]/g, c => SIGNS[c]);
    s = bars(roots(s));
    s = s.replace(/(^|[^\\])%/g, '$1\\%').replace(/(\d) (?=\d)/g, '$1\\,');
    for (let i = 0; i < 2; i++) s = s.replace(/\u0001(\d+)\u0002/g, (_, n) => kept[n]);
    // KaTeX never breaks inside \\text, so long phrases are split into words that can wrap on a phone.
    s = s.replace(/\\text\{([^}\u0600-\u06ff]{24,})\}/g, (_, phrase) =>
      phrase.trim().split(/ +/).map(word => `\\text{${word}}`).join('\\ \\allowbreak '));
    // The phantom gives Arabic words, which KaTeX has no measurements for, a normal line height.
    return s.replace(/\\text\{([^}]*[\u0600-\u06ff][^}]*)\}/g, '\\text{\\vphantom{Àg}$1}');
  }
  return convert;
})();
