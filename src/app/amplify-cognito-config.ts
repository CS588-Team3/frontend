"use client";

import { Amplify, type ResourcesConfig } from "aws-amplify";

export const authConfig: ResourcesConfig["Auth"] = {
  Cognito: {
    userPoolId: "us-east-1_aU1nhG6NH",
    userPoolClientId: "2ij2hqqhs3gqqrvoaicv34qdms",
    loginWith: {
      oauth: {
        domain: "us-east-1au1nhg6nh.auth.us-east-1.amazoncognito.com", // remove https://
        scopes: ["email", "openid", "profile"],
        redirectSignIn: [
          "https://d2y4x707vtgp8u.cloudfront.net/",
          "http://localhost:3000/"
        ],
        redirectSignOut: [
          "https://d2y4x707vtgp8u.cloudfront.net/",
          "http://localhost:3000/"
        ],
        responseType: "code",
      },
    },
  },
};

Amplify.configure({ Auth: authConfig }, { ssr: true });

export default function ConfigureAmplifyClientSide() {
  return null;
}
