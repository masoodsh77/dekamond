export type UserType = {
  gender: string;
  name: userName;
  location: userLocation;
  email: string;
  login: userLogin;
  dob: userDob;
  registered: userRegistered;
  phone: string;
  cell: string;
  id: userId;
  picture: userPicture;
  nat: string;
};

export type userName = {
  title: string;
  first: string;
  last: string;
};

export type userLocation = {
  street: {
    number: number;
    name: string;
  };
  city: string;
  state: string;
  country: string;
  postcode: number;
  coordinates: {
    latitude: string;
    longitude: string;
  };
  timezone: {
    offset: string;
    description: string;
  };
};

export type userLogin = {
  uuid: string;
  username: string;
  password: string;
  salt: string;
  md5: string;
  sha1: string;
  sha256: string;
};

export type userDob = {
  date: string;
  age: number;
};

export type userRegistered = {
  date: string;
  age: number;
};

export type userId = {
  name: string;
  value: string;
};

export type userPicture = {
  large: string;
  medium: string;
  thumbnail: string;
};
