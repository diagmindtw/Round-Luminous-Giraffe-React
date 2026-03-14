import React, { Fragment } from 'react'

import { Helmet } from 'react-helmet'

import BlogPostHeader9 from '../components/blog-post-header9'
import './home.css'

const Home = (props) => {
  return (
    <div className="home-container">
      <Helmet>
        <title>Round Luminous Giraffe</title>
        <meta property="og:title" content="Round Luminous Giraffe" />
        <link
          rel="canonical"
          href="https://round-luminous-giraffe-fp24m4.teleporthq.site/"
        />
        <meta
          property="og:url"
          content="https://round-luminous-giraffe-fp24m4.teleporthq.site/"
        />
      </Helmet>
      <BlogPostHeader9
        date={
          <Fragment>
            <span className="home-text1">September 15, 2022</span>
          </Fragment>
        }
        avatarName={
          <Fragment>
            <span className="home-text2">Fashionista</span>
          </Fragment>
        }
        articleBody={
          <Fragment>
            <span className="home-text3">
              Stay ahead of the curve with our insights on the hottest fashion
              trends for this season.
            </span>
          </Fragment>
        }
        blogPostTitle={
          <Fragment>
            <span className="home-text4">安胎</span>
          </Fragment>
        }
      ></BlogPostHeader9>
    </div>
  )
}

export default Home
