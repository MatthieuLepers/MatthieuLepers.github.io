export default {
  iso: {
    'fr-FR': 'Français',
    'en-GB': 'English',
  },
  Date: {
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    daySuffix: ['st', 'nd', 'rd'],
    defaultDaySuffix: 'th',
  },
  Achievements: {
    title: 'Achievements',
    resetAchievement: 'Reset "{0}" achievement',
    resetProjectAchievements: 'Reset all achievements for "{0}"',
  },
  Header: {
    myProfilOnLinkedIn: 'View my profile on LinkedIn',
    myProfilOnMalt: 'View my profile on Malt',
    myProfilOnGitHub: 'View my GitHub',
  },
  Animations: {
    title: 'Interactive animations',
  },
  Home: {
    headerTitle: 'Welcome to my galaxy!',
    menu: {
      title: 'Choose a destination',
      portfolioBtn: 'Full-Stack Dev Portfolio',
      collaborationBtn: 'Collaboration',
      animationsBtn: 'Interactive animations',
      commentBtn: 'Leave a comment',
    },
  },
  Hero: {
    hello: 'Hello',
    iam: 'I’m Matthieu',
    jobName: 'FullStack Developper',
    youGetAProject: 'Need a complex app?',
    aboutMe: 'About me...',
    aboutMeParagraph: 'As a senior JS developer specializing in interactive apps and complex systems, I deliver high-performance and scalable solutions.',
    numbers: {
      yearOfExperiences: 'Years\nof experience',
      accomplishedMissions: 'Long\nmissions completed',
    },
  },
  Project: {
    tryIt: 'Try it',
    tryProject: 'Try {0}',
    showOnGitHub: 'View project {0} on GitHub',
    technologies: 'Technologies',
    deployment: 'Deployment',
    tools: 'Tools',
    GravitySimulation: {
      regenerate: 'Restart',
      showQuadTree: 'Show QuadTree',
      hideQuadTree: 'Hide QuadTree',
      trackCenterOfMass: 'Track center of mass',
      untrackCenterOfMass: 'Untrack center of mass',
      start: 'Start',
    },
  },
  Page: {
    backToPresentation: 'Back to presentation',
    previousProject: 'Previous project',
    nextProject: 'Next project',
  },
  AxiosErrors: {
    RecaptchaV3: {
      MISSING_TOKEN_ERROR: 'The ReCaptcha V3 token is missing.',
      INVALID_TOKEN_ERROR: 'The ReCaptcha V3 token is invalid.',
      INVALID_ACTION_ERROR: 'The ReCaptcha V3 action is invalid.',
      SUSPICIOUS_ACTIVITY_ERROR: 'ReCaptcha V3 detected suspicious activity.',
    },
    YupValidation: {
      NO_MATCHING_SCHEMA_ERROR: 'Validation failed: no matching schema found.',
      MANDATORY_FIELD_ERROR: 'This field is required.',
      EMAIL_FORMAT_ERROR: 'Invalid email address.',
      MAXIMUM_FIELD_LENGTH_ERROR: 'Maximum character limit exceeded.',
      UNKNOWN_DOCUMENT_VARIANT_ERROR: 'This CV template is not supported.',
    },
    CustomValidation: {
      INVALID_REQUEST_TYPE_ERROR: 'This type of request is not supported.',
      REQUEST_CREATION_ERROR: 'Your request could not be completed due to a server error.',
      INVALID_EMAIL_ERROR: 'The email address provided is not a valid professional email address.',
      DUPLICATED_ERROR: 'A request of this type is already pending for this company.',
      BLACKLISTED_COMPAGNY_ERROR: 'This company is blacklisted.',
    },
  },
  Collaboration: {
    title: 'Collaboration',
    nav: {
      contractTypes: 'Contract types',
      receiveCv: 'Request my CV',
      contactMe: 'Contact me',
    },
    panels: {
      tag: {
        favorite: 'Preferred',
        possible: 'Possible',
      },
      form: {
        mandatoryFields: 'Required fields',
        fields: {
          lastName: {
            label: 'Last name',
            placeholder: 'Your last name',
          },
          firstName: {
            label: 'First name',
            placeholder: 'Your first name',
          },
          email: {
            label: 'Professional email',
            placeholder: 'e.g. firstname.lastname{at}company.com',
          },
          message: {
            label: 'Reason for your request',
            placeholder: 'Details about your request, the assignment, or the collaboration you have in mind.',
          },
          variant: {
            label: 'CV Template',
            options: {
              generic: 'Generic CV',
              frontendGeneric: 'Front-End Developer CV',
              frontendVue: 'Vue.js Front-End Developer CV',
              frontendReact: 'React.js Front-End Developer CV',
              fullstackVueNodeNest: 'Vue.js / NestJS / TypeScript Full-Stack Developer CV',
              backendNodeNest: 'NestJS / TypeScript Back-End Developer CV',
            },
          },
          appealMessage: {
            label: 'Appeal this decision',
            placeholder: 'Explain why you believe this decision should be reconsidered...',
          },
          sendSkillsPortfolio: {
            label: 'Include my skills portfolio alongside my CV',
          },
          nextUpdateSubscription: {
            label: 'I would like to receive the next update of this document when it is published, without having to submit another request. | I would like to receive the next updates of these documents when they are published, without having to submit another request.',
          },
        },
        consentWarning: 'This is a one-time authorization, not a subscription. It only applies to the next update of the document. | This is a one-time authorization, not a subscription. It only applies to the next updates of the documents.',
        submit: {
          label: 'Submit request',
          portfolio: 'Back to portfolio',
          retry: 'Back to form',
          appeal: 'Submit appeal',
        },
        submitWarning: 'Submitting this form does not guarantee that the document will be sent. | Submitting this form does not guarantee that the documents will be sent.',
      },
      contractTypes: {
        freelance: {
          title: 'Freelance',
          description: 'A collaboration built on expertise and trust',
          paragraphs: [
            'Freelancers sell expertise and services, not presence or a set number of hours of availability.',
            'The scope of the assignment, objectives, responsibilities, working arrangements, and pricing are agreed upon jointly.',
            'On-site presence, fixed working hours, or any other organizational constraints are not inherently part of the service being provided and must be discussed and agreed upon in advance.',
          ],
        },
        cdi: {
          title: 'Permanent employment',
          description: 'An opportunity worth considering',
          paragraphs: [
            'Permanent employment is not my preferred way of working, but I remain open to opportunities.',
            'A company’s values, work environment, management style, proposed assignments, and career development opportunities are all factors that can make a difference.',
            'Above all, I value a collaboration where expectations are aligned and where I can make a meaningful contribution.',
          ],
        },
      },
      receiveCv: {
        title: 'Request my CV',
        quotes: [
          'My CV contains personal and professional information that I do not wish to share publicly.',
          'Its distribution is therefore subject to a prior request, so I can identify the recipient and their company.',
          'Every request is reviewed individually.',
        ],
      },
      receiveCvSuccess: {
        title: 'Your request has been submitted successfully!',
        subtitle: 'What happens next?',
        quote: {
          text1: 'I will be notified of your request and decide whether to proceed.',
          text2: 'Your request will be reviewed individually. Submitting a form does not guarantee that my CV will be sent.',
          decision: {
            accepted: {
              strong: 'Request approved:',
              text: '{strong} you will receive my CV by email.',
            },
            rejected: {
              strong: 'Request declined:',
              text: '{strong} you will receive an email explaining my decision and the reason behind it.',
            },
          },
        },
        appealQuote: {
          text1: 'I will be notified of your request and decide whether to proceed.',
          text2: 'In either case, you will receive an email explaining my decision and the reason behind it.',
          text3: 'Your request will be reviewed individually.',
          decision: {
            accepted: {
              strong: 'Appeal approved:',
              text: '{strong} your company will be removed from my blacklist.',
            },
            rejected: {
              strong: 'Appeal rejected:',
              text: '{strong} your company will remain on my blacklist.',
            },
          },
        },
      },
      receiveCvError: {
        title: 'Oops! Something went wrong!',
        subtitle: 'Your request was automatically rejected.',
        quote: 'My system rejected your request for the following reason: | My system rejected your request for the following reasons:',
      },
      receiveCvBlacklisted: {
        title: 'Oops! This company is blacklisted!',
        subtitle: 'Your company is currently on my list of companies I do not wish to work with.',
        reasonTitle: 'Reasons',
        cannotAppeal: {
          title: 'Unfortunately, you cannot appeal this decision.',
          quote: {
            line1: 'To me, trust is like an object orbiting a black hole.',
            line2: 'The closer you get, the harder it becomes to escape. And once you fall in, there is no way out.',
            line3: 'Your company has fallen into it. {line4}',
            line4: 'It is already too late.',
          },
        },
        canAppeal: {
          title: 'If you believe this decision deserves to be reconsidered, you may submit an appeal. Every appeal will be reviewed individually.',
          orbitWarning: 'My trust in your company has eroded… but all is not lost.',
          quote: 'Not everyone gets a second chance. You do. So make sure you take yours.',
        },
      },
    },
  },
};
