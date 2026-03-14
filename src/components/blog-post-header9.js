import React, { Fragment } from 'react'

import PropTypes from 'prop-types'

import './blog-post-header9.css'

const BlogPostHeader9 = (props) => {
  return (
    <div className="blog-post-header9-thq-blog-post-header3-elm thq-section-padding">
      <div className="blog-post-header9-thq-max-width-elm thq-section-max-width">
        <span className="blog-post-header9-thq-date-elm thq-body-small">
          {props.date ?? (
            <Fragment>
              <span className="blog-post-header9-text6">
                September 15, 2022
              </span>
            </Fragment>
          )}
        </span>
        <div className="thq-flex-column thq-card">
          <h1 className="thq-heading-1 blog-post-header9-thq-text-elm1">
            {props.blogPostTitle ?? (
              <Fragment>
                <span className="blog-post-header9-text5">
                  Discover the Latest Trends in Fashion
                </span>
              </Fragment>
            )}
          </h1>
          <div className="thq-divider-horizontal"></div>
          <span className="blog-post-header9-text1 thq-body-small">
            {props.articleBody ?? (
              <Fragment>
                <span className="blog-post-header9-text4">
                  Stay ahead of the curve with our insights on the hottest
                  fashion trends for this season.
                </span>
              </Fragment>
            )}
          </span>
          <button
            type="button"
            className="blog-post-header9-button thq-button-flat"
          >
            <span className="thq-body-small">Read more</span>
            <svg viewBox="0 0 1024 1024" className="thq-icon-small">
              <path d="M426 256l256 256-256 256-60-60 196-196-196-196z"></path>
            </svg>
          </button>
          <div className="blog-post-header9-thq-content-elm2">
            <img
              alt={props.avatarImageAlt}
              src={props.avatarImageSrc}
              className="blog-post-header9-thq-author-image1-elm thq-img-ratio-1-1 thq-img-round"
            />
            <div className="blog-post-header9-thq-author-elm">
              <span className="thq-body-small">Written by</span>
              <span className="thq-body-small">
                {props.avatarName ?? (
                  <Fragment>
                    <span className="blog-post-header9-text3">Fashionista</span>
                  </Fragment>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

BlogPostHeader9.defaultProps = {
  avatarImageAlt: 'Fashionista Avatar',
  avatarName: undefined,
  articleBody: undefined,
  blogPostTitle: undefined,
  avatarImageSrc:
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDN8fHVzZXJ8ZW58MHx8fHwxNzEwOTQyNjEyfDA&ixlib=rb-4.0.3&w=1400',
  date: undefined,
}

BlogPostHeader9.propTypes = {
  avatarImageAlt: PropTypes.string,
  avatarName: PropTypes.element,
  articleBody: PropTypes.element,
  blogPostTitle: PropTypes.element,
  avatarImageSrc: PropTypes.string,
  date: PropTypes.element,
}

export default BlogPostHeader9
