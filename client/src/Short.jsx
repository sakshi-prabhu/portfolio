import { hello } from './content.js'
import Article from './Article.jsx'

export const Hello = () => (
  <Article id="hello" title={hello.title} lead={hello.lead} />
)
