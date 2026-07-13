import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'

export default function ProfileInfo() {
  return (
    <div className="profile-info hero-enter hero-enter--4">
      <div className="profile-info__index">
        <span>01 — PROFILE</span>
        <span>BASED IN {profile.location}</span>
      </div>
      <div className="profile-info__bio">
        <p>{profile.bio}</p>
      </div>
      <dl className="profile-info__contact">
        <div>
          <dt>EMAIL</dt>
          <dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd>
        </div>
        <div>
          <dt>STATUS</dt>
          <dd>{profile.availability}</dd>
        </div>
      </dl>
      <a className="profile-info__link" href="#contact">
        START A PROJECT <ArrowUpRight size={17} strokeWidth={1.5} />
      </a>
    </div>
  )
}
