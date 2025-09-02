import { createReducer, on } from '@ngrx/store';
import { ApplicationDataState } from '../app.state';
import {
  createApplicationAction,
  updateApplicationByIdAction,
} from '../actions/applicationdata.action';
import { v4 as uuidv4 } from 'uuid';

const intialState: Array<ApplicationDataState> = [
  {
    id: '8ad82120-9ac9-40f2-8ed1-b2d55b3c432d',
    applicationName: 'Application 1',
    applicationNormalizedName: 'application_1',
    applicationCreatedOn: '2024-11-12T22:53:52.060147',
    applicationUpdatedOn: '2025-02-25T22:53:52.060147',
    applicationActive: true,
  },
  {
    id: 'd676d849-8b9a-47fc-b03d-6a65c980e670',
    applicationName: 'Application 2',
    applicationNormalizedName: 'application_2',
    applicationCreatedOn: '2023-07-23T16:59:27.459428',
    applicationUpdatedOn: '2024-03-27T16:59:27.459428',
    applicationActive: false,
  },
  {
    id: '7770b115-9e70-450e-a2f8-6ade76af775b',
    applicationName: 'Application 3',
    applicationNormalizedName: 'application_3',
    applicationCreatedOn: '2025-04-09T07:33:54.596550',
    applicationUpdatedOn: '2025-09-20T07:33:54.596550',
    applicationActive: false,
  },
  {
    id: '5276f90c-66e3-4c05-8d8d-4a61b6bb5642',
    applicationName: 'Application 4',
    applicationNormalizedName: 'application_4',
    applicationCreatedOn: '2025-08-25T01:23:37.847341',
    applicationUpdatedOn: '2026-09-08T01:23:37.847341',
    applicationActive: false,
  },
  {
    id: '6ffe3b96-6171-4b92-b8a7-5d9e7ed261d7',
    applicationName: 'Application 5',
    applicationNormalizedName: 'application_5',
    applicationCreatedOn: '2025-02-10T22:10:03.734724',
    applicationUpdatedOn: '2025-07-19T22:10:03.734724',
    applicationActive: false,
  },
  {
    id: 'f4d699ce-bc52-4f27-b232-1dc2d34001f2',
    applicationName: 'Application 6',
    applicationNormalizedName: 'application_6',
    applicationCreatedOn: '2024-10-07T12:17:46.248778',
    applicationUpdatedOn: '2024-10-14T12:17:46.248778',
    applicationActive: true,
  },
  {
    id: '4d15e2af-4631-487e-9b1b-79856ad35f3f',
    applicationName: 'Application 7',
    applicationNormalizedName: 'application_7',
    applicationCreatedOn: '2024-09-10T18:42:30.373824',
    applicationUpdatedOn: '2025-07-16T18:42:30.373824',
    applicationActive: false,
  },
  {
    id: '619d748d-285c-4878-8fba-57892a3a5cd3',
    applicationName: 'Application 8',
    applicationNormalizedName: 'application_8',
    applicationCreatedOn: '2025-08-05T18:19:26.881700',
    applicationUpdatedOn: '2025-09-03T18:19:26.881700',
    applicationActive: true,
  },
  {
    id: '6c02a1e2-2883-4cd9-87fb-df1d62533a66',
    applicationName: 'Application 9',
    applicationNormalizedName: 'application_9',
    applicationCreatedOn: '2024-05-09T10:43:47.690553',
    applicationUpdatedOn: '2024-08-10T10:43:47.690553',
    applicationActive: true,
  },
  {
    id: 'e31b580f-e6f2-4463-bcc3-369670e992d1',
    applicationName: 'Application 10',
    applicationNormalizedName: 'application_10',
    applicationCreatedOn: '2023-06-12T23:45:20.175888',
    applicationUpdatedOn: '2023-11-26T23:45:20.175888',
    applicationActive: false,
  },
  {
    id: '95869813-64a7-4cf6-96a5-f4779805d0da',
    applicationName: 'Application 11',
    applicationNormalizedName: 'application_11',
    applicationCreatedOn: '2023-10-08T12:24:24.576278',
    applicationUpdatedOn: '2024-05-09T12:24:24.576278',
    applicationActive: true,
  },
  {
    id: 'c6790ebf-27f1-45d3-a44f-8fba35e7572a',
    applicationName: 'Application 12',
    applicationNormalizedName: 'application_12',
    applicationCreatedOn: '2022-12-18T11:23:35.492607',
    applicationUpdatedOn: '2022-12-28T11:23:35.492607',
    applicationActive: true,
  },
  {
    id: '58bf62b4-7285-4b9a-871b-10e7e78b93f2',
    applicationName: 'Application 13',
    applicationNormalizedName: 'application_13',
    applicationCreatedOn: '2023-11-07T23:14:11.365511',
    applicationUpdatedOn: '2024-10-31T23:14:11.365511',
    applicationActive: true,
  },
  {
    id: 'c52d182e-3d35-4db6-afef-46b0c372c807',
    applicationName: 'Application 14',
    applicationNormalizedName: 'application_14',
    applicationCreatedOn: '2023-11-08T06:12:22.841765',
    applicationUpdatedOn: '2023-11-13T06:12:22.841765',
    applicationActive: true,
  },
  {
    id: 'ad8382f4-3908-4a18-bf71-10bd618a36f4',
    applicationName: 'Application 15',
    applicationNormalizedName: 'application_15',
    applicationCreatedOn: '2024-10-03T22:31:58.457206',
    applicationUpdatedOn: '2025-03-14T22:31:58.457206',
    applicationActive: true,
  },
  {
    id: 'ea00cba7-edcc-4d61-ae7e-ea5a99373658',
    applicationName: 'Application 16',
    applicationNormalizedName: 'application_16',
    applicationCreatedOn: '2022-11-24T12:56:09.101003',
    applicationUpdatedOn: '2023-07-13T12:56:09.101003',
    applicationActive: false,
  },
  {
    id: 'b561b3ca-6a7b-47eb-8883-9a2b69ba54ad',
    applicationName: 'Application 17',
    applicationNormalizedName: 'application_17',
    applicationCreatedOn: '2025-01-03T19:11:27.597278',
    applicationUpdatedOn: '2025-05-10T19:11:27.597278',
    applicationActive: false,
  },
  {
    id: '42aa0bc2-0c3a-4ee3-934f-7d6881ad646a',
    applicationName: 'Application 18',
    applicationNormalizedName: 'application_18',
    applicationCreatedOn: '2024-04-27T08:00:16.206005',
    applicationUpdatedOn: '2025-05-22T08:00:16.206005',
    applicationActive: false,
  },
  {
    id: '927a0d21-a473-48f4-afc9-e48307ec9abb',
    applicationName: 'Application 19',
    applicationNormalizedName: 'application_19',
    applicationCreatedOn: '2024-04-30T14:05:55.454335',
    applicationUpdatedOn: '2024-06-22T14:05:55.454335',
    applicationActive: false,
  },
  {
    id: '8b4fd66f-a440-4db0-acaf-992a2277c3d2',
    applicationName: 'Application 20',
    applicationNormalizedName: 'application_20',
    applicationCreatedOn: '2024-04-02T10:22:09.382844',
    applicationUpdatedOn: '2024-11-26T10:22:09.382844',
    applicationActive: false,
  },
  {
    id: '8c72fb82-bd9b-40a4-bd77-03840a1f0a97',
    applicationName: 'Application 21',
    applicationNormalizedName: 'application_21',
    applicationCreatedOn: '2024-08-24T16:29:06.723894',
    applicationUpdatedOn: '2024-12-08T16:29:06.723894',
    applicationActive: true,
  },
  {
    id: '6ebaa4b0-8d34-4574-b503-cba15aa900af',
    applicationName: 'Application 22',
    applicationNormalizedName: 'application_22',
    applicationCreatedOn: '2024-03-09T16:36:40.251060',
    applicationUpdatedOn: '2024-10-20T16:36:40.251060',
    applicationActive: false,
  },
  {
    id: 'db99fde5-a19c-433f-835c-116418ed9d42',
    applicationName: 'Application 23',
    applicationNormalizedName: 'application_23',
    applicationCreatedOn: '2023-01-13T14:47:25.559216',
    applicationUpdatedOn: '2023-12-23T14:47:25.559216',
    applicationActive: false,
  },
  {
    id: '12c83005-6922-4b6e-8f5f-27b2b7b7ec27',
    applicationName: 'Application 24',
    applicationNormalizedName: 'application_24',
    applicationCreatedOn: '2023-04-19T09:21:53.605818',
    applicationUpdatedOn: '2023-07-20T09:21:53.605818',
    applicationActive: true,
  },
  {
    id: '5dba2cfb-ad15-4aab-bb82-33e86aab7aa9',
    applicationName: 'Application 25',
    applicationNormalizedName: 'application_25',
    applicationCreatedOn: '2024-11-01T08:01:26.906440',
    applicationUpdatedOn: '2025-04-04T08:01:26.906440',
    applicationActive: false,
  },
  {
    id: '93c82103-8481-46d3-abf0-9fb58afa5783',
    applicationName: 'Application 26',
    applicationNormalizedName: 'application_26',
    applicationCreatedOn: '2023-06-03T14:38:09.864627',
    applicationUpdatedOn: '2024-04-10T14:38:09.864627',
    applicationActive: true,
  },
  {
    id: 'abfdaec6-0bcd-49f7-9a83-1ec554b0e6a0',
    applicationName: 'Application 27',
    applicationNormalizedName: 'application_27',
    applicationCreatedOn: '2024-02-29T18:43:17.957442',
    applicationUpdatedOn: '2024-11-20T18:43:17.957442',
    applicationActive: false,
  },
  {
    id: '25af8f98-40e1-4b1b-a06a-88b82918cbf1',
    applicationName: 'Application 28',
    applicationNormalizedName: 'application_28',
    applicationCreatedOn: '2025-05-31T09:56:15.128278',
    applicationUpdatedOn: '2026-06-16T09:56:15.128278',
    applicationActive: false,
  },
  {
    id: 'ea8506f5-96ad-4dc0-b49d-a9b1f85148c8',
    applicationName: 'Application 29',
    applicationNormalizedName: 'application_29',
    applicationCreatedOn: '2024-09-06T12:22:42.296097',
    applicationUpdatedOn: '2024-12-11T12:22:42.296097',
    applicationActive: true,
  },
  {
    id: 'b895b241-9227-455c-bc20-208537115634',
    applicationName: 'Application 30',
    applicationNormalizedName: 'application_30',
    applicationCreatedOn: '2025-03-27T20:08:14.931487',
    applicationUpdatedOn: '2025-07-20T20:08:14.931487',
    applicationActive: false,
  },
];

export const applicationDataReducer = createReducer(
  intialState,
  on(updateApplicationByIdAction, (state, { application }) => {
    // let uuid = '';
    // do {
    //   uuid = uuidv4();
    // } while (state.findIndex((x) => x.applicationId == uuid) !== -1);
    // let app: ApplicationDataState = {
    //   ...application,
    //   applicationId: uuid,
    //   applicationUpdatedOn: Date.UTC.toString(),
    // };
    let newState = state.filter((x) => x.id !== application.id);
    return [...newState, { ...application }];
  }),
  on(createApplicationAction, (state, prop) => {
    let temp = { ...prop.application };
    temp.applicationCreatedOn = Date.UTC.toString();
    temp.applicationUpdatedOn = Date.UTC.toString();
    temp.applicationNormalizedName = temp.applicationName.toLowerCase();

    return [...state, temp];
  })
);
