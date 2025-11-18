import './App.css';
import blackChair from './Images/black_chair.avif';
import jellyFish from './Images/jelly_fish.avif';
import wtfAlien from './Images/wtf_alien.avif';
import space from './Images/space.avif';
import science from './Images/science.avif';
document.body.style.background = '#000';
document.body.style.color = '#fff';

function App() {
  return (
    <div className="App">
      {/* HERO SECTION */}
      <section className="hero-section">
        <h1 className="hero-title">The Science Hub</h1>
        <p className="hero-description">
          Welcome to our platform dedicated to scientific storytelling. Join us in exploring the wonders of science and innovation.
        </p>
        <button className="join-btn">Join the Club</button>
        <div className="hero-collage">
          <img
            src={jellyFish}
            className="collage-image collage-image-1"
            alt="Jellyfish"
          />
          <img
            src={science}
            className="collage-image collage-image-2"
            alt="Science"
          />
          <img
            src={space}
            className="collage-image collage-image-3"
            alt="Outer space science"
          />
          <img
            src={wtfAlien}
            className="collage-image collage-image-4"
            alt="Painting of an alien"
          />
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section">
        <div className="about-content">
          <div className="about-image-group">
            <img
              src={blackChair}
              className="about-chair-image"
              alt="Black chair"
            />
          </div>
          <div className="about-text-group">
            <h3 className="about-story-title">Our Story</h3>
            <p className="about-story">
              The UTD Science Communications Club is a vibrant community passionate about sharing the marvels of science through compelling narratives. We aim to inspire curiosity and foster a deeper understanding of scientific concepts through engaging content and activities. Join us on this enlightening journey!
            </p>
            <button className="learn-more-btn">Learn More</button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
