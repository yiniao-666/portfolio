import { profile } from '../data/profile'

export default function BrandHeader() {
  return (
    <header className="brand-header hero-enter hero-enter--1">
      <a className="brand-header__statement" href="#top" aria-label="返回首页顶部">
        {profile.statement.split('\n').map((line) => (
          <span key={line}>{line}</span>
        ))}
      </a>
      <a className="brand-mark" href="#work" aria-label="查看精选项目">
        <span>Y</span>
        <i aria-hidden="true" />
        <span>N</span>
        <b aria-hidden="true" />
      </a>
      <div className="brand-header__edition">
        <span>PORTFOLIO</span>
        <span>© 2026</span>
      </div>
    </header>
  )
}
