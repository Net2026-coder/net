const questionBank = [
    // --- Type: MCQ (Standard) ---
    {
        id: 1,
        type: 'mcq',
        question: "Who formulated the 'Five Laws of Library Science'?",
        options: ["S.R. Ranganathan", "Melvil Dewey", "C.A. Cutter", "W.C. Berwick Sayers"],
        correctIndex: 0,
        category: "Foundations",
        explanation: `
            <h3>Dr. S.R. Ranganathan (1892-1972)</h3>
            <p><strong>Shiyali Ramamrita Ranganathan</strong> is universally recognized as the <em>Father of Library Science in India</em>. His most famous contribution, the <strong>Five Laws of Library Science</strong>, was first published in 1931. These laws are:</p>
            <ol>
                <li>Books are for use.</li>
                <li>Every reader his/her book.</li>
                <li>Every book its reader.</li>
                <li>Save the time of the reader.</li>
                <li>The Library is a growing organism.</li>
            </ol>
            <p><strong>Why it matters:</strong> Before Ranganathan, libraries were often seen as storehouses to preserve books. His philosophy shifted the focus to <em>service</em> and <em>access</em>. The first law ("Books are for use") was a revolutionary departure from the idea of preservation for preservation's sake.</p>
            <p><strong>Historical Context:</strong> Ranganathan was a mathematician turned librarian. He identified the chaos in library organization during his studies in London and vowed to create a scientific method for classification, leading to the <em>Colon Classification</em> system.</p>
        `
    },
    // --- Type: Match The Following ---
    {
        id: 2,
        type: 'match',
        category: "Information Systems",
        question: "Match the following Library Concepts with their Proponents:",
        matchData: {
            listA: ["A. POPSI", "B. PRECIS", "C. Uniterm Indexing", "D. KWIC"],
            listB: ["1. Derek Austin", "2. G. Bhattacharyya", "3. H.P. Luhn", "4. Mortimer Taube"]
        },
        options: [
            "A-2, B-1, C-4, D-3",
            "A-1, B-2, C-3, D-4",
            "A-2, B-1, C-3, D-4",
            "A-4, B-3, C-2, D-1"
        ],
        correctIndex: 0,
        explanation: `
            <h3>Indexing Systems & Proponents</h3>
            <ul>
                <li><strong>POPSI (Postulate-based Permuted Subject Indexing)</strong>: Developed by <strong>G. Bhattacharyya</strong>. It is based on Ranganathan's General Theory of Subject Indexing. It uses the analytic-synthetic method.</li>
                <li><strong>PRECIS (Preserved Context Index System)</strong>: Developed by <strong>Derek Austin</strong> for the British National Bibliography (BNB) in the early 1970s as an alternative to chain indexing.</li>
                <li><strong>Uniterm Indexing</strong>: Proposed by <strong>Mortimer Taube</strong> in 1953. It introduced the concept of coordinate indexing using single terms (uniterms).</li>
                <li><strong>KWIC (Key Word In Context)</strong>: A permutation index introduced by <strong>H.P. Luhn</strong> of IBM in the late 1950s. It relies on the title of the document to generate index entries.</li>
            </ul>
            <p><strong>Evolution:</strong> These systems represent the shift from pre-coordinate indexing (like LCSH) to post-coordinate systems that allowed for more flexible computer-based retrieval in the mid-20th century.</p>
        `
    },
    // --- Type: Assertion & Reasoning ---
    {
        id: 3,
        type: 'assertion',
        category: "Management",
        question: "Assertion (A) and Reason (R) type question:",
        assertion: "Evaluation of library services is essential for improvement.",
        reason: "Evaluation helps in identifying the strengths and weaknesses of the existing services.",
        options: [
            "Both (A) and (R) are true and (R) is the correct explanation of (A).",
            "Both (A) and (R) are true but (R) is NOT the correct explanation of (A).",
            "(A) is true but (R) is false.",
            "(A) is false but (R) is true."
        ],
        correctIndex: 0,
        explanation: `
            <h3>Library Evaluation Logic</h3>
            <p><strong>Analysis of Assertion (A):</strong> Evaluation is indeed a critical management function. Without assessing performance, a library cannot know if it is meeting user needs or using resources efficiently. Thus, (A) is True.</p>
            <p><strong>Analysis of Reason (R):</strong> The primary purpose of evaluation <em>is</em> to diagnose the current state—what works (strengths) and what doesn't (weaknesses). This diagnosis directly leads to the 'improvement' mentioned in the assertion.</p>
            <p><strong>Conclusion:</strong> Since the reason accurately explains the <em>mechanism</em> by which the assertion operates (Evaluation -> Identification of Gaps -> Improvement), (R) is the correct explanation of (A).</p>
        `
    },
    // --- Type: Ascending/Descending Order ---
    {
        id: 4,
        type: 'order',
        category: "Public Library Acts",
        question: "Arrange the following Indian States in chronological order of enactment of their Public Library Acts:",
        orderItems: ["Tamil Nadu (Madras)", "Manipur", "Karnataka (Mysore)", "West Bengal"],
        options: [
            "Tamil Nadu -> Karnataka -> West Bengal -> Manipur",
            "Tamil Nadu -> West Bengal -> Karnataka -> Manipur",
            "Karnataka -> Tamil Nadu -> Manipur -> West Bengal",
            "West Bengal -> Tamil Nadu -> Karnataka -> Manipur"
        ],
        correctIndex: 0,
        explanation: `
            <h3>Chronology of Public Library Acts in India</h3>
            <ol>
                <li><strong>Tamil Nadu (Madras) Public Library Act</strong>: Enacted in <strong>1948</strong>. This was the first library legislation in independent India, spearheaded by Dr. S.R. Ranganathan.</li>
                <li><strong>Karnataka (Mysore) Public Library Act</strong>: Enacted in <strong>1965</strong>. It is often cited as one of the most comprehensive acts.</li>
                <li><strong>West Bengal Public Library Act</strong>: Enacted in <strong>1979</strong>.</li>
                <li><strong>Manipur Public Library Act</strong>: Enacted in <strong>1988</strong>.</li>
            </ol>
            <p><strong>Historical Significance:</strong> Legislation ensures funding (often via library cess) and proper governance structure. The 1948 Madras Act set the precedent for all subsequent state acts.</p>
        `
    },
    {
        id: 5,
        type: 'mcq',
        question: "Which topology requires a central controller or hub?",
        options: ["Star", "Mesh", "Ring", "Bus"],
        correctIndex: 0,
        category: "ICT",
        explanation: `
            <h3>Star Topology</h3>
            <p>In a <strong>Star Topology</strong>, all nodes (computers) are individually connected to a central connection point, such as a hub or switch. A cable break in one line only affects that single node, not the entire network.</p>
            <p><strong>Comparison:</strong></p>
            <ul>
                <li><strong>Ring:</strong> Data travels in a circle; failure in one node can break the loop.</li>
                <li><strong>Bus:</strong> All devices share a single communication line (backbone).</li>
                <li><strong>Mesh:</strong> Devices are interconnected; highly reliable but expensive cabling.</li>
            </ul>
        `
    }
];

const conceptsBank = [
    {
        id: 101,
        title: "The Invisible Web (Deep Web)",
        intro: "The vast, unindexed portion of the World Wide Web that standard search engines cannot retrieve.",
        content: `
            <h3>Overview</h3>
            <p>The <strong>Invisible Web</strong>, often interchangeably (though sometimes inaccurately) referred to as the Deep Web, constitutes the part of the World Wide Web whose contents are not indexed by standard web search engines. It is estimated to be several orders of magnitude larger than the "Surface Web" (the part of the web indexed by Google, Bing, etc.). For library science professionals, understanding the Invisible Web is crucial because the majority of high-quality, scholarly, and proprietary information resides here, effectively hidden from the casual user.</p>

            <h3>1. Historical Origins</h3>
            <p><strong>When was it introduced?</strong><br>The concept of the "Invisible Web" was first articulated in <strong>1994</strong> by <strong>Dr. Jill Ellsworth</strong>. She used the term to describe websites that were not registered with any search engine. In the early days of the internet, search engines (like AltaVista or Lycos) relied heavily on manual submissions or very simple crawlers that could easily be blocked or confused.</p>
            <p><strong>Evolution of the Term:</strong><br>In 2001, Michael K. Bergman published a seminal white paper titled <em>"The Deep Web: Surfacing Hidden Value"</em>. Bergman compared the search engine experience to dragging a net across the surface of the ocean: while a great deal might be caught in the net, there is a wealth of information that is deep and therefore missed. He estimated that the Deep Web was 400 to 550 times larger than the Surface Web.</p>

            <h3>2. Why Does It Exist? (The Technical "Why")</h3>
            <p>The existence of the Invisible Web is not necessarily due to secrecy, but rather the technical limitations of traditional web crawlers (spiders). Search engines work by following hyperlinks from one static page to another. The Invisible Web exists because:</p>
            <ul>
                <li><strong>Dynamic Databases:</strong> This is the largest component. Many websites generate pages only when a user types a query into a search box (e.g., the library catalog or Amazon's search results). A crawler cannot "type" queries; it can only follow links. Therefore, the content inside the database remains invisible until a specific request pulls it out.</li>
                <li><strong>Gated/Password Protected Content:</strong> Resources that require a login (subscription journals, private corporate networks, paid digital libraries) block crawlers effectively via authentication protocols.</li>
                <li><strong>Non-HTML Formats:</strong> Historically, search engines struggled to index non-text formats like multimedia, complex PDFs, or proprietary data formats, though this has improved significantly in the last decade.</li>
                <li><strong>The "Omitted" Web:</strong> Pages that have no inbound links from other pages (orphan pages) cannot be discovered by crawlers unless they are manually submitted.</li>
            </ul>

            <h3>3. Relevance to Library Science</h3>
            <p><strong>Why is it used/important?</strong><br>For the reference librarian or information scientist, the Invisible Web is the primary workspace. Standard Google searches often yield commercial, popular, or superficial results.</p>
            <ul>
                <li><strong>Academic Integrity:</strong> The "good stuff"—peer-reviewed journals, primary source documents, and validated statistics—almost always lives in the Deep Web (e.g., JSTOR, EBSCOhost, ProQuest).</li>
                <li><strong>Information Retrieval Skills:</strong> Librarians must possess the "how" knowledge to navigate these unindexed waters. This involves knowing which specific databases to query rather than relying on a general search engine.</li>
                <li><strong>Federated Search:</strong> Libraries use specific tools (Discovery Layers) to search across multiple Deep Web databases simultaneously, effectively creating a "Google-like" experience for the Deep Web content they subscribe to.</li>
            </ul>

            <h3>4. Deep Web vs. Dark Web</h3>
            <p>It is vital to distinguish the <em>Deep Web</em> from the <em>Dark Web</em>. The Deep Web includes your medical records, banking info, and library databases—benign content kept private for security or technical reasons. The Dark Web is a small subsection of the Deep Web that has been intentionally hidden and requires specific software (like Tor) to access, often associated with illicit anonymity. Librarians primarily deal with the Deep Web.</p>

            <h3>Conclusion</h3>
            <p>The Invisible Web represents the rigorous, specialized, and often expensive information layer of the internet. As "Information Navigators," librarians serve as the bridge between the user and this hidden reservoir of knowledge.</p>
        `
    },
    {
        id: 102,
        title: "Bibliometrics",
        intro: "The quantitative analysis of academic literature and publication patterns.",
        content: `
            <h3>Definition & Scope</h3>
            <p><strong>Bibliometrics</strong> is the statistical analysis of books, articles, or other publications. It is a major sub-field of library and information science (LIS) that uses mathematical methods to study the distribution of information patterns. It answers questions like: <em>Who are the most influential authors? Which journals are the core of a discipline? How does scientific knowledge spread?</em></p>

            <h3>1. Historical Origins</h3>
            <p><strong>Who introduced it?</strong><br>While early statistical counts of bibliography existed in the early 20th century, the term "Bibliometrics" was formally coined by <strong>Alan Pritchard</strong> in <strong>1969</strong>. He defined it as "the application of mathematics and statistical methods to books and other media of communication," replacing the older, more cumbersome term "Statistical Bibliography."</p>

            <h3>2. The Three Fundamental Laws</h3>
            <p>Bibliometrics is grounded in three empirical laws that describe the behavior of literature:</p>
            
            <h4>A. Bradford’s Law of Scattering (1934)</h4>
            <p><strong>Proposed by:</strong> Samuel C. Bradford.<br>
            <strong>Concept:</strong> If you collect all articles on a specific subject, a small number of "core" journals will contain about one-third of the articles. A second, larger group of journals will contain the next third, and a vast number of peripheral journals will contain the final third. <br>
            <strong>Why it's used:</strong> Librarians use this to decide which journals to subscribe to. If budget is limited, buying the "core" journals yields the highest return on investment.</p>
            
            <h4>B. Lotka’s Law of Scientific Productivity (1926)</h4>
            <p><strong>Proposed by:</strong> Alfred J. Lotka.<br>
            <strong>Concept:</strong> It describes the frequency of publication by authors. It states that the number of authors making <em>n</em> contributions is about 1/<em>n</em>² of those making one. In simple terms: a very small number of elite researchers produce the vast majority of research, while most researchers publish only once.</p>
            
            <h4>C. Zipf’s Law of Word Frequency (1935)</h4>
            <p><strong>Proposed by:</strong> George Kingsley Zipf.<br>
            <strong>Concept:</strong> Relates to the frequency of words in a text. The most frequent word will occur approximately twice as often as the second most frequent word, three times as often as the third, and so on. This is foundational for search engine indexing algorithms.</p>

            <h3>3. Modern Applications: Scientometrics & Altmetrics</h3>
            <p><strong>Why is it used today?</strong><br>In the modern era, bibliometrics has evolved into <strong>Scientometrics</strong> (measuring science). It is the backbone of:</p>
            <ul>
                <li><strong>Impact Factor (IF):</strong> Deciding which journals are prestigious.</li>
                <li><strong>H-Index:</strong> Measuring the productivity and impact of an individual scientist.</li>
                <li><strong>University Rankings:</strong> Institutions are ranked globally based on citation counts derived from bibliometric analysis.</li>
            </ul>
        `
    },
    {
        id: 103,
        title: "Five Laws of Library Science",
        intro: "The seminal philosophy proposing the core values of the library profession.",
        content: `
            <h3>Overview</h3>
            <p>The <strong>Five Laws of Library Science</strong> are a theory proposed by <strong>S.R. Ranganathan</strong> in 1931, detailing the principles of operating a library system. Many librarians worldwide accept them as the foundations of their philosophy.</p>

            <h3>1. History & Introduction</h3>
            <p><strong>Who introduced it?</strong><br>Dr. Shiyali Ramamrita Ranganathan, a mathematician and librarian from India. Often called the Father of Library Science in India.<br>
            <strong>When?</strong><br>First formulated in <strong>1928</strong>, published as a book in <strong>1931</strong>.</p>
            
            <h3>2. The Laws in Depth</h3>
            <p><strong>1. Books are for use.</strong><br>
            <em>Context:</em> Historically, books were chained to shelves to prevent theft. The focus was preservation. Ranganathan argued that a book's existence is unjustified if it is not read. This shifted the focus from storage to access (Open Access systems, longer hours, convenient location).</p>
            
            <p><strong>2. Every reader his/her book.</strong><br>
            <em>Context:</em> Usefulness is universal. Libraries must serve <em>all</em> members of the community, regardless of class, gender, or education. This is the root of the "Right to Information" and democratic access.</p>
            
            <p><strong>3. Every book its reader.</strong><br>
            <em>Context:</em> Even obscure books have an audience. It is the librarian's duty, through cataloging and reference service, to find the reader for every item in the collection.</p>
            
            <p><strong>4. Save the time of the reader.</strong><br>
            <em>Context:</em> Efficiency is key. This justifies cataloging systems, clear signage, practical shelving, and eventually, computerization. If a user cannot find info quickly, the system is failing.</p>
            
            <p><strong>5. The Library is a growing organism.</strong><br>
            <em>Context:</em> A library is not a building; it is an evolving entity. It grows in collection (new books), in staff, and in users. This law dictates the need for flexible architecture (modular furniture) and weeding (removing outdated books) to maintain health.</p>
            
            <h3>3. Modern Relevance</h3>
            <p>Though written for books, these laws adapt perfectly to the digital age. "Books" becomes "Information," and "Reader" becomes "User."</p>
        `
    },
    {
        id: 104,
        title: "Digital Object Identifier (DOI)",
        intro: "The standard for persistent identification of academic and professional content.",
        content: `
            <h3>Overview</h3>
            <p>A <strong>DOI (Digital Object Identifier)</strong> is a unique alphanumeric string assigned by a registration agency (the International DOI Foundation) to identify content and provide a persistent link to its location on the Internet.</p>

            <h3>1. History</h3>
            <p><strong>Who introduced it?</strong><br>The DOI system was initiated by the Association of American Publishers (AAP) in <strong>1996</strong> and formally launched at the Frankfurt Book Fair in <strong>1997</strong>. It became an ISO standard (ISO 26324) in 2012.</p>
            
            <h3>2. The Problem of "Link Rot"</h3>
            <p><strong>Why is it used?</strong><br>Before DOIs, citations used URLs (e.g., www.journal.com/vol1/article.pdf). If the journal revamped its website or changed servers, that link broke ("404 Error"). This phenomenon is called Link Rot. A DOI solves this by adding a layer of indirection. The DOI <em>10.1000/xyz</em> points to a directory, which then redirects to the current URL. If the URL changes, the publisher only needs to update the directory entry once; all citations remain valid.</p>

            <h3>3. Structure</h3>
            <p>A DOI has two parts: <strong>Prefix</strong> and <strong>Suffix</strong>, separated by a slash.</p>
            <ul>
                <li><strong>Prefix (e.g., 10.1038):</strong> Assigns the registrant (publisher), e.g., 10.1038 belongs to Nature Publishing Group.</li>
                <li><strong>Suffix (e.g., nphys1170):</strong> Uniquely identifies the object. Determined by the publisher.</li>
            </ul>
        `
    },
    {
        id: 105,
        title: "Information Literacy",
        intro: "The critical skill set required to navigate the modern information landscape.",
        content: `
            <h3>Overview</h3>
            <p><strong>Information Literacy (IL)</strong> is the ability to recognize when information is needed and to locate, evaluate, and effectively use the needed information. It is the core specific competency of the library profession in the 21st century.</p>

            <h3>1. History</h3>
            <p><strong>When/Who?</strong><br>The term was coined by <strong>Paul Zurkowski</strong> in <strong>1974</strong> in a report for the National Commission on Libraries and Information Science. He described "information literates" as people trained in the application of information resources to their work.</p>

            <h3>2. Evolution of Frameworks</h3>
            <p><strong>ACRL Standards (2000):</strong><br>For years, IL was defined by 5 standards (Determine extent, Access, Evaluate, Use, Legal/Ethical). This was a very linear, skill-based approach.</p>
            
            <p><strong>ACRL Framework (2016):</strong><br>The Association of College & Research Libraries (ACRL) shifted to a conceptual "Framework" with 6 frames:</p>
            <ol>
                <li><strong>Authority Is Constructed and Contextual:</strong> Experts verify information, but authority depends on the situation (e.g., a tweet might be primary evidence in sociology but not cited in biology).</li>
                <li><strong>Information Creation as a Process:</strong> The format (book, blog, tweet) dictates the underlying creation and editing process.</li>
                <li><strong>Information Has Value:</strong> Intellectual property, copyright, and the cost of access.</li>
                <li><strong>Research as Inquiry:</strong> Research is open-ended questioning, not just finding "the answer."</li>
                <li><strong>Scholarship as Conversation:</strong> Participating in a global discourse of ideas.</li>
                <li><strong>Searching as Strategic Exploration:</strong> Searching is non-linear and iterative.</li>
            </ol>
            
            <h3>3. Why is it vital?</h3>
            <p>In the age of "Fake News" and algorithmic bias, IL is no longer just a library skill; it is a survival skill for democratic citizenship.</p>
        `
    },
    {
        id: 106,
        title: "MARC 21 Standards",
        intro: "The digital scaffolding that allows library catalogs to communicate globally.",
        content: `
            <h3>Overview</h3>
            <p><strong>MARC (MAchine-Readable Cataloging)</strong> is a set of standards for the representation and communication of bibliographic and related information in machine-readable form. It is the language that computers use to exchange catalog records.</p>
            
            <h3>1. History</h3>
            <p><strong>Origins:</strong> Developed by <strong>Henriette Avram</strong> at the Library of Congress in the <strong>1960s</strong>. Before MARC, library catalogs were physical card decks. Sharing data meant physically mailing cards. Avram's work allowed records to be stored on magnetic tape and shared instantly.</p>
            <p><strong>Evolution:</strong> MARC 21 was released in 1999, merging USMARC and CAN/MARC (Canadian) into a single standard for the 21st century.</p>
            
            <h3>2. Structure</h3>
            <p>A MARC record consists of three main components:</p>
            <ul>
                <li><strong>Leader:</strong> Only 24 characters. Contains codes for computer processing (e.g., record status, type of record).</li>
                <li><strong>Directory:</strong> An index to the location of the variable fields within the record.</li>
                <li><strong>Variable Fields:</strong> The actual data.
                    <ul>
                        <li><em>1XX:</em> Main Entry (Author)</li>
                        <li><em>245:</em> Title Statement</li>
                        <li><em>260/264:</em> Publication Info</li>
                        <li><em>300:</em> Physical Description</li>
                        <li><em>6XX:</em> Subject Headings</li>
                    </ul>
                </li>
            </ul>
            
            <h3>3. Why Does It Matter?</h3>
            <p>Without MARC, every library system (Koha, Libsys, Alma) would be an island. MARC allows a library in India to download a catalog record created by the Library of Congress in the USA, saving millions of hours of duplicate cataloging work (Copy Cataloging).</p>
        `
    },
    {
        id: 107,
        title: "Open Access (OA) Movement",
        intro: "The global push to make research outputs distributed online, free of cost or other access barriers.",
        content: `
            <h3>Overview</h3>
            <p><strong>Open Access (OA)</strong> refers to the practice of providing unrestricted access via the Internet to peer-reviewed scholarly research. It is a direct response to the "Serials Crisis," where journal subscription costs skyrocketed beyond library budgets.</p>
            
            <h3>1. The Three 'B' Definitions</h3>
            <p>The modern OA movement is defined by three key declarations:</p>
            <ul>
                <li><strong>Budapest Open Access Initiative (2002):</strong> Defined OA and introduced the strategies of Self-Archiving (Green OA) and OA Journals (Gold OA).</li>
                <li><strong>Bethesda Statement on Open Access Publishing (2003):</strong> Focused on the biomedical research community.</li>
                <li><strong>Berlin Declaration (2003):</strong> Broadened the scope to include cultural heritage and stipulated that content must be free to read <em>and</em> reuse (CC licenses).</li>
            </ul>
            
            <h3>2. Types of Open Access</h3>
            <ul>
                <li><strong>Gold OA:</strong> The final published version is freely available on the publisher's website immediately. Often requires the author to pay an Article Processing Charge (APC).</li>
                <li><strong>Green OA:</strong> The author archives a version (preprint or postprint) in a repository (like Shodhganga or arXiv), subject to publisher embargoes.</li>
                <li><strong>Diamond/Platinum OA:</strong> Immediate open access without fees for either authors or readers, usually funded by institutions.</li>
            </ul>
        `
    },
    {
        id: 108,
        title: "Library of Congress Classification (LCC)",
        intro: "A system of library classification developed by the Library of Congress.",
        content: `
            <h3>Overview</h3>
            <p><strong>LCC</strong> is a classification system that was first developed in the late 19th and early 20th centuries to organize and arrange the book collections of the Library of Congress. Unlike Dewey Decimal (DDC), which is purely numerical, LCC is alphanumeric.</p>
            
            <h3>1. History</h3>
            <p><strong>Development:</strong> Herbert Putnam, Librarian of Congress, initiated it in <strong>1897</strong>. He determined that DDC was practically too limited for the massive collection of a national library. It was modeled loosely on the Cutter Expansive Classification.</p>
            
            <h3>2. Structure</h3>
            <p>LCC divides all knowledge into 21 basic classes, each identified by a single letter of the alphabet (A-Z, excluding I, O, W, X, Y).</p>
            <ul>
                <li><strong>A:</strong> General Works</li>
                <li><strong>B:</strong> Philosophy, Psychology, Religion</li>
                <li><strong>Q:</strong> Science</li>
                <li><strong>Z:</strong> Bibliography, Library Science</li>
            </ul>
            <p>These are subdivided by a second letter (e.g., Q is Science, QA is Mathematics) and then by numbers (QA76 is Computer Science). This creates a very granular call number ideal for large academic collections.</p>
            
            <h3>3. LCC vs. DDC</h3>
            <p>LCC is enumerative (lists every subject explicitly), while DDC is hierarchical. LCC is preferred by large university libraries because it produces shorter call numbers for complex subjects and allows for infinite expansion.</p>
        `
    },
    {
        id: 109,
        title: "Z39.50 Information Retrieval Protocol",
        intro: "The granddaddy of library network protocols, facilitating searching globally.",
        content: `
            <h3>Overview</h3>
            <p><strong>Z39.50</strong> is a client-server protocol for searching and retrieving information from remote computer databases. It is an ANSI/NISO standard (ISO 23950).</p>
            
            <h3>1. How It Works</h3>
            <p>It allows a user in one system (the Client) to search the database of another system (the Server) without knowing the search syntax of the remote system. 
            <br><em>Example:</em> You are using Koha in Your Library. You want to see if the Delhi University Library has a book. You search in <em>your</em> Koha interface. Behind the scenes, Z39.50 translates your query, sends it to DU, gets the result, and displays it to you in your familiar format.</p>
            
            <h3>2. History</h3>
            <p>Origins in the <strong>1970s</strong>, standardized in 1988, and widely adopted in the 1990s. While older, it remains the backbone of Inter-Library Loan (ILL) and copy cataloging systems worldwide.</p>
            
            <h3>3. Modern Successor: SRU/SRW</h3>
            <p>While Z39.50 is robust, it is complex and predates the modern web. It is being gradually supplemented by <strong>SRU (Search/Retrieve via URL)</strong>, which uses XML and HTTP, making it more "web-friendly."</p>
        `
    },
    {
        id: 110,
        title: "Spiral of Scientific Method",
        intro: "Ranganathan's model visualizing the dynamic process of theory development.",
        content: `
            <h3>Overview</h3>
            <p>The <strong>Spiral of Scientific Method</strong> is a diagrammatic representation proposed by <strong>S.R. Ranganathan</strong> to explain how a subject evolves from raw data to fundamental laws. It establishes Library Science as a true "Science."</p>
            
            <h3>The Four Quadrants</h3>
            <p>The spiral moves clockwise through four quadrants:</p>
            <ol>
                <li><strong>Quadrant 1 (Empirical Phase):</strong> Observation of facts. Collection of data without prejudice. (Senses are dominant).</li>
                <li><strong>Quadrant 2 (Hypothesizing Phase):</strong> Analysis of data. Inductive logic is applied to derive a temporary hypothesis or generalization. (Intellect is dominant).</li>
                <li><strong>Quadrant 3 (Deductive Phase):</strong> The hypothesis is tested. Deductive logic is used to predict consequences. "If this law is true, then X must happen."</li>
                <li><strong>Quadrant 4 (Verification Phase):</strong> Real-world testing. If the prediction holds, the hypothesis becomes a Law. If not, the cycle restarts.</li>
            </ol>
            
            <h3>Significance</h3>
            <p>Ranganathan used this to prove that Library Science follows this exact cycle: observing reader behavior, formulating laws (Five Laws), testing them in administration, and refining them. Use of this methodology validates the discipline's scientific status.</p>
        `
    }
];

// Helper: Shuffle Array (Fisher-Yates)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function getDailyQuestions() {
    const TODAY_KEY = new Date().toDateString();
    // VERSION BUMP: v2 -> v3 to force refresh for user
    const storedData = localStorage.getItem('daily_quiz_data_v3');

    if (storedData) {
        const parsed = JSON.parse(storedData);
        if (parsed.date === TODAY_KEY) {
            return parsed.questions;
        }
    }

    // GENERATE 30 QUESTIONS
    // Logic: Create a pool of randomized indices to simulate "new" questions from our limited bank
    let pool = [];
    const baseCount = questionBank.length;

    // Fill pool with random questions
    for (let i = 0; i < 30; i++) {
        // Randomly pick an index from the base bank (0 to length-1)
        const randomIndex = Math.floor(Math.random() * baseCount);
        const original = questionBank[randomIndex];
        // Clone and assign new ID 1-30
        pool.push({ ...original, id: i + 1 });
    }

    localStorage.setItem('daily_quiz_data_v3', JSON.stringify({
        date: TODAY_KEY,
        questions: pool
    }));

    return pool;
}

function getDailyConcepts() {
    const TODAY_KEY = new Date().toDateString();
    // VERSION BUMP: v2 -> v3
    const storedData = localStorage.getItem('daily_concepts_data_v3');

    if (storedData) {
        const parsed = JSON.parse(storedData);
        if (parsed.date === TODAY_KEY) {
            return parsed.concepts;
        }
    }

    // GENERATE 10 CONCEPTS
    // Logic: Shuffle the Concepts Bank and take 10
    // Shuffling gives a different order every day.
    const shuffled = shuffleArray([...conceptsBank]);
    const selected = shuffled.slice(0, 10);

    localStorage.setItem('daily_concepts_data_v3', JSON.stringify({
        date: TODAY_KEY,
        concepts: selected
    }));

    return selected;
}

// Global Expose
window.getDailyQuestions = getDailyQuestions;
window.getDailyConcepts = getDailyConcepts;
