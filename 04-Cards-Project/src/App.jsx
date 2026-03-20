import React from "react";
import { Bookmark } from "lucide-react";
import Card from "./Components/Card";

const App = () => {
  const jobs = [
    {
      brandLogo:
        "https://imgs.search.brave.com/S2fQQhnFOhHewWUJDYsLPPylcVhIAM6gaO3fsBsZOHg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNDIv/MDU4LzY1My9zbWFs/bC9nb29nbGUtbG9n/by1pY29uLWVkaXRv/cmlhbC1mcmVlLXBu/Zy5wbmc",
      companyName: "Google",
      datePosted: "5 days ago",
      jobRole: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      payment: "$45/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "https://imgs.search.brave.com/bKMfgYr3NQqDpNjV0Zdjr16G6GnvPGEasr3F-5auYUw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZXJp/dmlzLm9yZy93cC1j/b250ZW50L3VwbG9h/ZHMvMjAxOC8wMi9B/bWF6b24tTG9nby1U/cmFuc3BhcmVudC1Q/TkctMzAweDMwMC5w/bmc",
      companyName: "Amazon",
      datePosted: "2 days ago",
      jobRole: "Backend Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      payment: "$60/hr",
      location: "Bangalore, India",
    },
    {
      brandLogo:
        "https://imgs.search.brave.com/UceU11h4pV4aVZbbDQ9_z9so9BCQPMGXD9Uv6FnFmRo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjgv/MzM5Lzk2My9zbWFs/bC9taWNyb3NvZnQt/aWNvbi1sb2dvLXN5/bWJvbC1mcmVlLXBu/Zy5wbmc",
      companyName: "Microsoft",
      datePosted: "1 week ago",
      jobRole: "Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      payment: "$55/hr",
      location: "Hyderabad, India",
    },
    {
      brandLogo:
        "https://imgs.search.brave.com/QpQQaUkD0bIAekvPR1Y9cIRFHxNbH1rwZlIsi2kz2D4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTUv/MjEwLzg5MC9zbWFs/bC9tZXRhLWxvZ28t/c3F1YXJlLXJvdW5k/ZWQtbWV0YS1sb2dv/LW1ldGEtbG9nby1m/cmVlLWRvd25sb2Fk/LWZyZWUtcG5nLnBu/Zw",
      companyName: "Meta",
      datePosted: "3 days ago",
      jobRole: "React Developer",
      tag1: "Part Time",
      tag2: "Junior Level",
      payment: "$40/hr",
      location: "Remote (India)",
    },
    {
      brandLogo:
        "https://imgs.search.brave.com/F0_vdcs_0I3d5jjSVFq3wlk0rtAeB-t3gkCoJd14dBM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjAv/NDg5LzI5MS9zbWFs/bC8zZC1sb2dvLW9m/LWFwcGxlLWlwaG9u/ZS1mcmVlLXBuZy5w/bmc",
      companyName: "Apple",
      datePosted: "6 days ago",
      jobRole: "iOS Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      payment: "$70/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "https://imgs.search.brave.com/Nz9WAWpjH4XStGm_tb-oX_Rk5f4qqk0kWLAT1ffsaOI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNDgv/MTE2LzM1NC9zbWFs/bC9uZXRmbGl4LWxv/Z28taWNvbi1mcmVl/LXBuZy5wbmc",
      companyName: "Netflix",
      datePosted: "4 days ago",
      jobRole: "UI Engineer",
      tag1: "Contract",
      tag2: "Mid Level",
      payment: "$65/hr",
      location: "Remote",
    },
    {
      brandLogo:
        "https://imgs.search.brave.com/oI2ZKsaaRPBhQhRLnNvePOI04gLsOLmJC9KlBfAU2r4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zaW1p/bGFycG5nLmNvbS9f/bmV4dC9pbWFnZT91/cmw9aHR0cHM6Ly9p/bWFnZS5zaW1pbGFy/cG5nLmNvbS9maWxl/L3NpbWlsYXJwbmcv/dmVyeS10aHVtYm5h/aWwvMjAyMC8wNi9B/ZG9iZS1sb2dvLXRy/YW5zcGFyZW50LWJh/Y2tncm91bmQtUE5H/LnBuZyZ3PTM4NDAm/cT03NQ",
      companyName: "Adobe",
      datePosted: "2 days ago",
      jobRole: "Frontend Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      payment: "$50/hr",
      location: "Noida, India",
    },
    {
      brandLogo:
        "https://imgs.search.brave.com/PXYxak-lsyQEum2ScDue3SFR1uJq-AqJ4TIzxlcqa3g/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/cG5nbWFydC5jb20v/ZmlsZXMvMjMvSWJt/LUxvZ28tUE5HLnBu/Zw",
      companyName: "IBM",
      datePosted: "1 day ago",
      jobRole: "Cloud Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      payment: "$58/hr",
      location: "Pune, India",
    },
    {
      brandLogo:
        "https://imgs.search.brave.com/9HzTlvxH0yJhAGJHe3J7yJortMZICx0tY9cmMhdsAJk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/cG5nYWxsLmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvMTUvT3Jh/Y2xlLUxvZ28tUE5H/LUNsaXBhcnQucG5n",
      companyName: "Oracle",
      datePosted: "3 days ago",
      jobRole: "Database Developer",
      tag1: "Part Time",
      tag2: "Mid Level",
      payment: "$52/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "https://imgs.search.brave.com/G6pdsG_Saa5wKih0ygSLOYZOq88rMESekI0Sdi0CXHM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/dmNjb2FzdGNsZWFu/dXAub3JnL3dwLWNv/bnRlbnQvdXBsb2Fk/cy8yMDE4LzA4L2xv/Z28tc2FsZXNmb3Jj/ZS1wbmctc2FsZXNm/b3JjZS1jb21wYW55/LWxvZ28tcG5nLWRv/d25sb2FkLTYwMC5w/bmc",
      companyName: "Salesforce",
      datePosted: "5 days ago",
      jobRole: "Full Stack Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      payment: "$68/hr",
      location: "Hyderabad, India",
    },
  ];

  return (
    <div className="parent">
      {jobs.map(function (elem) {
        return (
          <Card
            company={elem.companyName}
            post={elem.jobRole}
            datePosted={elem.datePosted}
            tag1={elem.tag1}
            tag2={elem.tag2}
            payment={elem.payment}
            location={elem.location}
            brandLogo={elem.brandLogo}
          />
        );
      })}
    </div>
  );
};

export default App;
