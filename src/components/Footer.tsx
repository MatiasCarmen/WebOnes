import { Link } from 'react-router'
import { site } from '../data/site'
import { openMail } from './openMail'

const recentPosts = [
  { day: '15', title: 'On these beams, we’re.', comments: 28 },
  { day: '17', title: 'We’ll be a sensation for', comments: 29 },
  { day: '18', title: 'We’ll be a sensation for', comments: 29 },
]

const networks = [
  ['behance', 'https://www.behance.net'],
  ['facebook', 'https://www.facebook.com'],
  ['twitter', 'https://twitter.com'],
  ['instagram', 'https://www.instagram.com'],
]

const links = [
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/blog', label: 'Blog' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact Us' },
]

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
                <p>{site.footer.about}</p>
                <ul className="social-icons sx-social-links">
                  {networks.map(([name, url]) => (
                    <li key={name}>
                      <a href={url} className={`fa fa-${name}`} aria-label={name} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-sm-6">
              <div className="widget recent-posts-entry-date">
                <h5 className="widget-title">Resent Post</h5>
                <div className="widget-post-bx">
                  {recentPosts.map((post) => (
                    <div className="widget-post clearfix" key={post.day}>
                      <div className="sx-post-date text-center text-uppercase text-white">
                        <strong className="p-date">{post.day}</strong>
                        <span className="p-month">Oct</span>
                        <span className="p-year">2022</span>
                      </div>
                      <div className="sx-post-info">
                        <div className="sx-post-header">
                          <h6 className="post-title">
                            <Link to="/blog">{post.title}</Link>
                          </h6>
                        </div>
                        <div className="sx-post-meta">
                          <ul>
                            <li className="post-author">
                              <i className="fa fa-user" />
                              By Admin
                            </li>
                            <li className="post-comment">
                              <i className="fa fa-comments" /> {post.comments}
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
                <h5 className="widget-title">Useful links</h5>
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
                <h5 className="widget-title">Contact Us</h5>
                <ul className="widget_address">
                  <li>{site.footer.address}</li>
                  <li>{site.email}</li>
                  {site.footer.phones.map((phone) => (
                    <li key={phone}>{phone}</li>
                  ))}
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
                  <h5 className="text-uppercase m-b10 m-t0">Subscribe to our newsletter!</h5>
                  <span>Never Miss Anything From {site.name} By Signing Up To Our Newsletter.</span>
                </div>
              </div>
              <div className="col-lg-5 col-md-6">
                <div className="call-to-action-right">
                  <div className="widget_newsletter">
                    <div className="newsletter-bx">
                      <form onSubmit={(event) => openMail(event, 'Newsletter subscription')}>
                        <div className="input-group">
                          <input
                            name="email"
                            type="email"
                            required
                            className="form-control"
                            placeholder="ENTER YOUR EMAIL"
                            aria-label="Your email"
                          />
                          <span className="input-group-btn">
                            <button type="submit" className="site-button" aria-label="Subscribe">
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
              <span className="copyrights-text">{site.footer.copyright}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
