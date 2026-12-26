import { Link } from 'react-router'
import { posts } from '../data/blog'
import { navigation, networks, site } from '../data/site'
import { openMail } from './openMail'

const recentPosts = posts.slice(0, 3)

const links = navigation.slice(1)

export function Footer() {
  return (
    <footer className="site-footer footer-large footer-dark footer-wide">
      <div className="footer-top overlay-wraper">
        <div className="overlay-main" />
        <div className="container">
          <div className="row">
            <div className="col-lg-3 col-md-6 col-sm-6">
              <div className="widget widget_about">
                <div className="logo-footer clearfix p-b15">
                  <Link to="/">
                    <img src="/assets/images/webones-logo-horizontal-negativo.svg" width="602" height="150" alt={site.name} />
                  </Link>
                </div>
                <p>{site.about}</p>
                <ul className="social-icons sx-social-links">
                  {networks.map(({ icon, label, url }) => (
                    <li key={icon}>
                      <a href={url} className={`fa fa-${icon}`} aria-label={label} target="_blank" rel="noreferrer" />
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-sm-6">
              <div className="widget recent-posts-entry-date">
                <h5 className="widget-title">Publicaciones</h5>
                <div className="widget-post-bx">
                  {recentPosts.map((post) => (
                    <div className="widget-post clearfix" key={post.url}>
                      <div className="sx-post-date text-center text-uppercase text-white">
                        <strong className="p-date">{post.day}</strong>
                        <span className="p-month">{post.month}</span>
                        <span className="p-year">{post.year}</span>
                      </div>
                      <div className="sx-post-info">
                        <div className="sx-post-header">
                          <h6 className="post-title">
                            <a href={post.url} target="_blank" rel="noreferrer">
                              {post.title}
                            </a>
                          </h6>
                        </div>
                        <div className="sx-post-meta">
                          <ul>
                            <li className="post-author">
                              <i className="fa fa-linkedin" />
                              {post.author}
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-sm-6 footer-col-3">
              <div className="widget widget_services inline-links">
                <h5 className="widget-title">Enlaces</h5>
                <ul>
                  {links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-sm-6">
              <div className="widget widget_address_outer">
                <h5 className="widget-title">Contacto</h5>
                <ul className="widget_address">
                  <li>{site.email}</li>
                  <li>{site.location}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="call-to-action-wrap">
            <div className="row">
              <div className="col-lg-7 col-md-6">
                <div className="call-to-action-left">
                  <h5 className="text-uppercase m-b10 m-t0">Cuéntanos qué proceso quieres mejorar</h5>
                  <span>Déjanos tu correo y conversamos sobre el reto que tu equipo quiere resolver.</span>
                </div>
              </div>
              <div className="col-lg-5 col-md-6">
                <div className="call-to-action-right">
                  <div className="widget_newsletter">
                    <div className="newsletter-bx">
                      <form onSubmit={(event) => openMail(event, 'Quiero mejorar un proceso')}>
                        <div className="input-group">
                          <input
                            name="email"
                            type="email"
                            required
                            className="form-control"
                            placeholder="TU CORREO"
                            aria-label="Tu correo"
                          />
                          <span className="input-group-btn">
                            <button type="submit" className="site-button" aria-label="Enviar">
                              <i className="fa fa-paper-plane-o" />
                            </button>
                          </span>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom overlay-wraper">
        <div className="overlay-main" />
        <div className="container">
          <div className="row">
            <div className="sx-footer-bot-left">
              <span className="copyrights-text">{site.copyright}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
