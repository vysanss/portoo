import { Fragment } from 'react';

// Merender "teks <b>tebal</b>" memakai fungsi render di `tags`; \n menjadi <br />.
const RichText = ({ text, tags = {} }) => {
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(/<(\w+)>(.*?)<\/\1>|\n/g)) {
    parts.push(text.slice(last, match.index));
    parts.push(match[1] ? tags[match[1]](match[2]) : <br />);
    last = match.index + match[0].length;
  }
  parts.push(text.slice(last));
  return parts.map((part, i) => <Fragment key={i}>{part}</Fragment>);
};

export default RichText;
