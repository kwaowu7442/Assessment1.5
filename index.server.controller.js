exports.render = function (req, res) {
  if (req.session.lastVisit) {
    console.log(req.session.lastVisit);
  }
  req.session.lastVisit = new Date();

  // Passing required properties directly to your EJS template view
  res.render('index', { 
    title: 'The MEAN Stack',
    studentName: 'Kwadwo Owusu',
    definitions: [
      { 
        name: 'MongoDB', 
        text: 'A popular open-source, document-oriented NoSQL database system designed to store web application data cleanly in flexible, JSON-like formats instead of traditional columns and rows.' 
      },
      { 
        name: 'Express', 
        text: 'A minimal and highly flexible Node.js web application framework providing a robust set of core features to build single, multi-page, and hybrid backend web applications seamlessly.' 
      },
      { 
        name: 'Angular', 
        text: 'A powerful structural development platform and frontend framework built entirely on TypeScript used for designing sophisticated, dynamic, and highly scalable single-page web user interfaces.' 
      },
      { 
        name: 'Node.js', 
        text: 'An open-source, cross-platform JavaScript runtime engine that executes code outside a web browser, enabling developers to build fast, asynchronous backend server tools and services.' 
      }
    ]
  });
};