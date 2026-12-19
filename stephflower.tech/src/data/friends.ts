export type Friend = {
    name:     string;
    url:      string;
    online:   boolean;
    message?: string;
}

export const friends: Friend[] = [
    { name: 'Leo Durrant',    url: 'https://leonic.co.uk/', online: true, message: 'drinking Dr pepper' },
    { name: 'Leondro Lio',    url: 'https://leondrolio.com/', online: true, message: 'Drinking pilk' },
    { name: 'Bruce Lay',    url: 'https://bruce-lay.com/now/', online: true },
    { name: 'Sheep',    url: 'https://sheep.nekoweb.org/', online: true },
    { name: 'Jack Anders',    url: 'https://amnexya.com/', online: true, message: 'Making the coolest music' },
    { name: 'Will Matthews',    url: 'https://willmatthews.xyz/', online: true },
    { name: 'Danny Piper',    url: 'https://www.djpiper28.co.uk/', online: true, message: 'Running DaaS' },
    { name: 'Ettolrach',    url: 'https://ettolrach.com/about/', online: true, message: 'Writing rust' },
    { name: 'Josh Sawyer',    url: 'https://jcsawyer.me/', online: true },
    { name: 'Charlie',    url: 'https://chazzox.uk/', online: false },
];
