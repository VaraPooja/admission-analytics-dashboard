
const getAdmissionAnalytics = () => {

  return new Promise((resolve, reject) => {

    setTimeout(() => {
      const data = {
        totalApplicants: 1250,
        verifiedApplicants: 820,
        rejectedApplicants: 180,

        programWise: [
          { name: "Engineering", value: 520 },
          { name: "Science", value: 430 },
          { name: "Arts", value: 300 }
        ],

        trends: [
          { date: "2025-01-01", value: 120 },
          { date: "2025-01-05", value: 260 },
          { date: "2025-01-10", value: 410 },
          { date: "2025-01-15", value: 580 },
          { date: "2025-01-20", value: 760 }
        ]
      };


      resolve(data)
    }, 500)


  })


}

export default getAdmissionAnalytics
