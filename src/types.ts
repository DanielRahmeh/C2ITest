export interface Feature {
  icon: string;
  label: string;
  text: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface Translation {
  nav: {
    home: string;
    about: string;
    services: string;
    contact: string;
    backToHome: string;
  };
  hero: {
    welcome: string;
    description: string;
    getStarted: string;
    learnMore: string;
  };
  timeline: {
    title: string;
    events: TimelineEvent[];
  };
  carousel: {
    title: string;
    learnMore: string;
    slide1: {
      title: string;
      description: string;
      image: string;
      features: Feature[];
    };
    slide2: {
      title: string;
      description: string;
      image: string;
      features: Feature[];
    };
    slide3: {
      title: string;
      description: string;
      image: string;
      features: Feature[];
    };
  };
  expertise: {
    title: string;
    cards: {
      title: string;
      description: string;
      image: string;
      icon: string;
      features: {
        icon: string;
        title: string;
        text: string;
      }[];
    }[];
  };
  clients: {
    title: string;
  };
  contact: {
    title: string;
    firstName: string;
    lastName: string;
    email: string;
    message: string;
    submit: string;
  };
  pages: {
    whyChoose: string;
    service: string;
    features: string;
    details: string;
    solutions: string;
    technology: string;
  };
}