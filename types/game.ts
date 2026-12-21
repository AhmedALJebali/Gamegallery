export interface TrendingGame {
  photo: string;
  title: string;
  followers: number;
}

export interface FeaturedGame {
  title: string;
  description1: string;
  description2?: string;
  image: string;
  toleft?: boolean;
  buttonText?: string;
}
