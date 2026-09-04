# By freeCodeCamp.org (2024 Version)

Dr. Charles Severance is one of the world's most popular programming instructors. In this course, he'll teach you C programming and object orientation with a little help from the classic C book from Kernighan and Ritchie. This is definitely the place to start if you want to learn C.

Welcome to C Programming for Everybody. My name is Charles Severance, and I'm your instructor for this course. This course and website is dedicated to learning the classic version of C programming language from the 1978 book written by Brian W. Kernighan and Dennis M. Ritchie. This book places the reader in the middle of the 1970s transition from a hardware-centered computer science to a focus on writing portable and efficient software.

C was used to develop operating systems like Unix, Minix, and Linux. Programming languages like Perl, Python, Java, JavaScript, and Ruby are all written in C. Software like early TCP/IP networking stack implementations that made the internet possible were written in C, and the first web browsers and web servers were written in C. Writing software in C enabled major advances in computer architecture and performance. Operating systems, compilers, and utilities could be recompiled to work on a new hardware platform once we had a C compiler for the new hardware.

So much software has been written in C over the past 40 years that there's a very good chance that much of the software that you use every day was either written in C or written in a programming language that was written in C. So we study C less as a programming language to use on a daily basis and more as the foundation of modern software and computing. In many ways, C is the technology equivalent of the Rosetta Stone in that it provides a connection between the programming languages of the past and the programming languages of the present.

The name `cc4` in `www.cc4.com` refers to the original Unix command `cc`, which was the command that you used to compile your C program. `cc` stood for C compiler, and it is featured on the first page of the first chapter of the K&R C book. Programmers like me from the 1970s and 1980s typed `cc` on Unix systems like the AT&T 3B2 to compile and run their first "Hello, World" program in C.

This material is being presented under fair use as we are making use of material from a copyrighted work that is out of print and not broadly available in any format. The book is also not available in any accessible format. We are making use of this material in a teaching and research context with a focus on studying its contribution to computing history. The material is available for free and online to anyone who wants to learn about the history of the C language, computing, and computer architecture. Welcome to the course.

Welcome to C Programming for Everybody. My name is Charles Severance, and I'm your instructor for this course. This course and website is dedicated to learning the classic version of C programming language from the 1978 book written by Brian W. Kernighan and Dennis M. Ritchie. This book places the reader in the middle of the 1970s transition from a hardware-centered computer science to a focus on writing portable and efficient software.

C was used to develop operating systems like Unix, Minix, and Linux. Programming languages like Perl, Python, Java, JavaScript, and Ruby are all written in C. Software like early TCP/IP networking stack implementations that made the internet possible were written in C, and the first web browsers and web servers were written in C. Writing software in C enabled major advances in computer architecture and performance. Operating systems, compilers, and utilities could be recompiled to work on a new hardware platform once we had a C compiler for the new hardware.

So much software has been written in C over the past 40 years that there's a very good chance that much of the software that you use every day was either written in C or written in a programming language that was written in C. So we study C less as a programming language to use on a daily basis and more as the foundation of modern software and computing. In many ways, C is the technology equivalent of the Rosetta Stone in that it provides a connection between the programming languages of the past and the programming languages of the present.

The name `cc4` in `www.cc4.com` refers to the original Unix command `cc`, which was the command that you used to compile your C program. `cc` stood for C compiler, and it is featured on the first page of the first chapter of the K&R C book. Programmers like me from the 1970s and 1980s typed `cc` on Unix systems like the AT&T 3B2 to compile and run their first "Hello, World" program in C.

This material is being presented under fair use as we are making use of material from a copyrighted work that is out of print and not broadly available in any format. The book is also not available in any accessible format. We are making use of this material in a teaching and research context with a focus on studying its contribution to computing history. The material is available for free and online to anyone who wants to learn about the history of the C language, computing, and computer architecture. Welcome to the course.

Hello and welcome to C Programming for Everybody. This lecture is putting C in a bit of a historical context. Now, if you're watching this lecture, you're probably familiar with some of my other classes. I just want to kind of let you know that I've been building a lot of classes. Most of you probably took Python for Everybody, available on Coursera, edX, and many other platforms. But I have a whole series of classes that are designed what I call the path of the master programmer, where I try to start people that no matter where you start, I want you to be able to learn to be a really good programmer and follow along as far as you want.

These are all my materials. They're all 100% free, open, and online, and they're really aimed at teaching everybody how to program. I mean, I started doing this back in 2012 with Coursera, and I have dedicated myself to making all my materials free and to create a path that anyone can take anywhere in the world regardless of economic challenges or other things in your life. I want everybody to have an opportunity to be a professional developer. So I encourage you, and frankly, if you haven't taken Python yet, like my Python for Everybody class, this course is going to be a little bit difficult.

So let's start with a history of C. The book we're looking at, the Kernighan and Ritchie C, *The C Programming Language* by Brian W. Kernighan and Dennis M. Ritchie, was published in 1978. The key thing is that it is a moment in history where everything changed. We're looking at this textbook and the text in this textbook and the language itself in the context of how it has impacted history.

The C programming language itself has a long history. There was a language called B, and they were using it at AT&T Bell Labs to build utilities and operating system stuff. But it was a little too word-oriented, and so the language C came as new computer hardware came out that supported byte addressing and the ability to load a string of bytes and store a string of bytes rather than a set of words. Words being larger than a byte and more than one character were packed into words, kind of like the '60s and early '70s. C wanted to make a character a sort of core low-level kind of data that the language would handle.

From the mid and early '70s, C and Unix kind of co-evolved. They wanted to build something that would make Unix work well on a PDP-11/20, and at the same time make it so they could port Unix to other systems. But really it was about the PDP-11/20s' cool memory architecture having to do with byte addressability. What happened was they were carefully rewriting Unix in C but then fixing C, laying the groundwork for Unix portability. By 1978, the K&R C book was published, and at that point, you could think of it as a summary of over a decade of research in how to build a portable programming language and then use that portable programming language to build a portable operating system.

C and Unix, of course, by 1989, C had become popular and there was a need to standardize it. So there's a variant of C called C89 that is the ANSI C, and then that same version was called C90 as ISO, the International Organization of Standards, also standardized that. That was our first version of C that we could all agree on. ANSI did not intend to go too far away from what we call K&R C, but instead it just nailed down a few things that by then were important to nail down. C has continued to evolve from 1990 to the present, and there are a number of major revisions. But the key thing that these revisions don't do in the modern version of C is they do not attempt to make C an easy-to-use language like Python or JavaScript. C knows its place in the panoply of languages and does a good job of that.

If we look at what's the future, C is a difficult language to use as a general-purpose language. Python is a great general-purpose language, but it's not a great systems programming language. The two things that are missing from C are the lack of really solid dynamic memory support in the core types and libraries, and there is no safe string type. Strings—there's no string in C; it's character arrays, and arrays have sizes. If you start putting stuff beyond the boundary of that array, things just blow up.

C++ is, to me, not the future version of C. It's really a more powerful, intricate, and flexible version of C for programmers who are doing really professional, intricate systems applications. Writing good C++ in some ways is more difficult than writing good C. The languages that sort of take on C's mantle in the general-purpose space are things like Java, JavaScript, C#, and Python. The key thing with these languages is they don't give you strings as just raw byte arrays, and they give us a simple object-oriented layer that keeps us away from the metal. The goal of C is to get close to the hardware, close to the metal. Java, JavaScript, C#, and Python are all great languages, and they're great for what we use them for. They're just not well suited for writing an operating system kernel.

The most likely language that is like C, the next C, is probably Rust. The idea of Rust is that it stays close to the metal but then gives us some simple and safe core data types. Recently, Linux is starting to accept some Rust in Linux, and so that means that Rust has to be mature; it means that Rust can't be evolving rapidly. I've seen situations where operating systems like macOS decide to depend on Python, so there's parts of macOS that depend on Python 2, but then they can't really upgrade to Python 3 because their operating system blah blah blah. So for an operating system to depend on a programming language like Rust, it really has to be mature and even more importantly, stable. You can't have clever innovations in the programming language causing regressions in an operating system, say like Linux.

So I look for Rust now. C has been around a long time. Before C, we call C starting in '72, the book is published in '78. Before C, most of us would write assembly language or Fortran. Some people wrote PL/I—that's not on here. Fortran is not really a general-purpose programming language; you wouldn't write a command like `cat` in Fortran. Fortran was really for scientific computations. The earliest computers in the '50s and '60s were either really specialized toward like payroll and HR systems or they were really specialized to doing computations. The ones that specialized in science were used for Fortran because it was just the right language for those computers that were aimed at doing scientific calculations.

C as a language was kind of none of the above in that it was aimed at writing system code: a kernel, an operating system, and the utilities around it, including other languages. C is kind of the mother tongue of all kinds of other derivative languages. Things like the Bash shell, Perl, Python, PHP, C++, JavaScript, Java, C#, and Objective-C just kind of were derivatives of this beginning of C. That's why you see a lot of patterns in these other languages that are similar, and that's because JavaScript and Java both inherited their `for` loop syntax from C.

I've got a couple of videos in this section. This is Brian Kernighan talking about the C programming language, and it's a short video. I didn't produce this video, but it's a great little video. Another video is from the creator of C++, Bjarne Stroustrup. This was an interview that I did with *IEEE Computer Magazine*.

On top of this history of the C language, we can look at a brief history of computers. I have a whole course called Internet History, Technology, and Security that really starts in the 1940s with a focus more on communication rather than computation, even though communication and computation were very much connected throughout the '40s through to today. In the early 1950s, computers, you best think of them as a multi-million dollar strategic asset. Every single computer, and a lot of them were custom-built. The first computer at Michigan State University, where I went to undergrad, was built by the electrical engineering students of that university based on some designs that they'd borrowed, I think from Iowa. Things like the programming language, the operating system—you didn't have a lot of generalization; you didn't have a lot of sharing. You tended to write code and put it on a paper tape or later a magnetic tape and load it and run it. You were just pretty happy if the code worked. You didn't need an operating system; these weren't multiprocessing computers. The software environment was very minimalist.

But in the late '50s and early '60s, you saw companies like IBM and Digital Equipment Corporation began selling general-purpose computers. They just could make them, and they started selling them. They still were expensive, and they were only in like a business would have a couple of computers to help them do payroll perhaps or something like that—something that was really, really important because the computers were expensive. But in the '60s, we really got to the point where the computer componentry, the chips, etc., were becoming commodities. You could just go to a place and buy chips, and then you could make a computer by buying a bunch of chips and putting those things together. Because you weren't building everything from scratch, the cost got a lot lower.

The other thing about these less expensive computers was they were a little slower, but by the end of the 1960s, there were a lot of computers. There were some super expensive, weird, one-off, small production computers. There were computers that had the previous generation of mini-computers where there were lots of them laying around old computer science departments or businesses that they weren't sure what they did with them; they wanted to buy a new one. And then there were just innovative new low-cost computers coming out.

In the '70s, in this milieu of just lots of new and old computer hardware, the question was: is there a way we can do things with all of this old hardware, and is there sort of one solution? That's where Unix and C came. Certainly after the '70s, we look at the '80s, and that's where microprocessors and personal computers came. We went from computers that were sizes of refrigerators or desks to the size of a computer that could be on a single chip. In the beginning, those personal computers like the IBM PC or Commodore PET, they had really bad performance. But that performance—once you could get everything on a single chip—could get faster very quickly. Because personal computers became a mass market item, a lot of money could be invested in personal computers.

By the 1990s, personal computers continued to grow, but to communicate and talk and exchange information became important. In the 1990s, we saw really an increasing focus on connecting computers with the internet and other kinds of networks. The performance of these computers and the price kept going down; the performance kept going up. By the time we get to the 2000s, Amazon's AWS was founded in 2002, and it used personal computer microprocessors like from Intel and produced computing as a commodity. You don't even buy computers anymore; you just go to Amazon and say I'll rent a computer for $7 a month.

In 1978, we see this moment where we're going from computers becoming more common, they're going down in price, and there's getting to be more and more of them, and there was a diversity of computers. These days, there's actually less diversity. If we go back in history and you take a look at my Internet History class, you can see I go to Bletchley Park and show you some of the earliest computations from the 1940s in World War II. We go to the Computer History Museum in California and visit with Gordon Bell and talk about the PDP-1, and he talks a lot about buying the components and putting the components together and how the mass availability of relatively low-cost components really allowed for a rapid innovation in computer architecture.

A computer that I used in my computer science degree was the Control Data CDC 6500, and I have a video where we visit the Living Computer Museum in Seattle, Washington, and see card readers work and card punches. If we ever get to the point where everything opens back up again, it's a tremendous visit to go see all the technology that really through the years. The Living Computer Museum likes to have everything running, and then you can take a look at a more modern, smaller computer: the Raspberry Pi. The Raspberry Pi is actually not an Intel-based system; it's based on ARM, the processor that really became popular as a result of the cell phone revolution. The Raspberry Pi takes what the technology was advanced—both low power and high performance technology that was advanced because of mobile phone innovations. The Raspberry Pi came out and was a good single-board computer.

Let's take a look at the operating system. Unix is the operating system that is connected with C. In the 1960s, there was a multi-user operating system called Multics, and then in the 1970s, they wanted to come up with yet another operating system and they called it eventually Unix. The DEC PDP-11/20, which was one of these new commodity part-based computers, was coming into the marketplace. In 1973, Unix was rewritten in C, but it only was there on the PDP-11, although they had laid the groundwork for portability from the beginning. They knew they wanted to have everything be portable; they just couldn't make it all portable the first version. They just had to make it run on the PDP-11. By 1978, Unix—the second computer that Unix had run on—was an Interdata 8/32, and that was quite a different computer. They really learned a lot about making Unix a portable bit of software from that. In the early 1970s, C was evolving in a way so that Unix could be ported. It's like, we got this problem between let's just say the PDP-11 and the Interdata, and how can we fix this? We can both change how the operating system works; we can change the operating system code and we can change the C compiler, and then we can rewrite the operating system code to get less and less assembly language and more and more C language. The idea was to get to the point where there was a very, very small amount of assembly language in Unix, and over the years that's gotten lower and lower.

Unix was rewritten—a number of versions came out in the '70s having to do with their portability. By 1978, Unix Version 7 could also run on a whole new architecture from DEC called the VAX systems. The University of California, Berkeley had their own distribution of Unix called BSD, the Berkeley Software Distribution. That was really cool because universities often pushed things like networking, TCP/IP, ARPANET. BSD Unix was the first place some of us saw TCP/IP in 1982. A company based solely on Unix called Sun Microsystems was founded. Sun was some work at Stanford, some work at Berkeley based on Unix, and they created what in effect was the Unix workstation marketplace. At this point, you could imagine that the world was about to just adopt Unix; Unix was the greatest thing ever. Computer science departments were teaching Unix in their operating systems classes in the mid-'80s.

The problem became AT&T had never come up really with a business plan for what the purpose of Unix was, and so there was some fits and starts as to how they could monetize this extremely popular thing. They didn't do a great job, and it took them a long time to figure out what was going to be successful. By the time AT&T sort of figured things out, the market had moved on.

Minix is an operating system that was developed in the Netherlands by Andrew Tanenbaum. He built a completely free and open-source operating system that was used for education. He built a textbook around it, and it was very popular, but he didn't want commercialization at least not at that point in time. He sort of held on to it too tightly—again kind of an intellectual property mistake. In 1991, a programmer named Linus Torvalds decided he was going to build a fresh ground-up implementation of the Unix kernel that was 100% free. He wasn't going to use Unix; he wasn't going to use Minix; he wanted to create another thing. Originally, it was just like a hobby: I'm going to try to see how far I can go. By 1992, Linux started to work, and it adopted this license called the GPL, which is the GNU Public License, which is a strongly open-source license in the way that it's difficult to take Linux out of open source. That meant that people could then invest in Linux, and so Linux has become Unix. Linux in the modern world is the Unix-like system, and Unix tried to hold on for a while but they really couldn't, so the remaining Unix distributions are a tiny, tiny fraction of the marketplace, and Linux is the marketplace.

We can see some of this in some of the videos that I've got. Andrew Tanenbaum will tell us the story of how Minix was created and how Minix kind of begat Linux, so there's some interesting stuff here.

Okay, so I'll lay on top of all this: remember that 1978 is this moment in history where I claim like everything changed. Now, I've been a computer scientist for a very long time. I started in 1975, and in 1975 I learned things like Fortran on a computer—that CDC 6500 computer ran a special operating system called SCOPE/Hustler. I knew how to do assembly, I knew Fortran, and even Pascal. Pascal in the '70s was one of these languages that was sort of like saying, "Look, here's the future." Pascal was really aimed at teaching, and so I used Pascal in educational contexts. As I became a professional programmer in the 1980s, I was using a bunch of stuff: assembly language, COBOL, a little bit of Unix and C. It wasn't like by the early '80s Unix was everywhere, at least not in the professional world, because the PC Revolution was happening. We had DOS; we had early Windows versions. I used things like dBASE and Turbo Pascal. I taught classes on the IBM 360 and I taught assembly language. I used the DEC VAX and I used the VMS (not Unix) operating system in Fortran. I also then taught in the mid-'80s on AT&T 3B2, I taught Unix, I taught C, and I taught Fortran.

Even though we can trace back to 1978 as the moment that everything changed, it's not like the market changed. The thing that happened in the 1990s though is that all these older computers and the older computer vendors like Burroughs, Unisys, IBM, Cray, and Control Data—as microprocessor speeds increased, all these little companies would create Unix workstations that were faster and faster and faster. Because they could build new hardware that was fast and then grab the Unix operating system and make their operating system work on their new hardware, it allowed for some amazing innovation. I was using Sun, Ardent, Stellar—these are all gone now. IBM RS/6000, Convex C2/2400. I had a NeXT on my desk. I used C, but TCP/IP, Windows, HTTP, the web—Windows and Mac OS were all kind of in the mix, but the innovation was really happening most rapidly in the Unix space.

By the 2000s, everything that I touched really had some aspect—I'm not a Windows person—so everything I touched had some aspect of Unix in it. Mac OS still has Unix in it, and Linux. My languages were sort of narrowing back down to Java, PHP, and JavaScript. In the 2010s, Linux, Mac OS, Python, PHP, JavaScript—things really have settled into a world in my own software development where I'm pretty much using Unix-like systems all the time and C-based or C-derived languages because Python, Java, PHP, and JavaScript are all based on C. That's why it's so important to understand C. I'm not writing C as a professional in any way, but I am using all my C knowledge every single day.

That's a sort of a picture of me in my office—that's an IBM PS/2 in my office. I was registering in 1989; I was registering with punch cards when I first started; I was using a line printer and punch cards. So there's my history.

Now, I think it's important to acknowledge that as I've shown you all these history documents and the videos and the oral histories that I've done, there is a preponderance of old white males in here. I think that it is important to talk a bit about that and why that is perhaps. I would encourage you to take a look at an article—it's actually a radio article, you can listen to it—about what happened to computer science. The title of the article is "When Women Stopped Coding." All the way up to 1980, computer science was just another field, and then it kept going up to sort of 1985, but then it went down. All these other fields have a pretty good gender mix, and computer science does not have a good gender mix. I would encourage you to listen to this article.

Another area that you can learn something about the diversity in computer science is this book by Jane Margolis called *Unlocking the Clubhouse*. The essence of the book is really talking about how social pressure, advertising pressure in the early '80s, made it seem as though computing was a guy thing. In particular, it made it so that young men even in high school would go fiddle around with computers as a hobby, and by the time they got to college they were pretty skilled. If you weren't skilled, the college classes were designed for people who already knew what programming was. If you were a woman and you hadn't played with computers in 1980 when you were like 14 years old, you came to college at a distinct disadvantage. This is what led to this falloff where colleges tended to teach to programmers who already knew how to program, and that really meant that the hobbyists—people who in their youth before they went to college played with programming as a hobby—had a tremendous advantage.

Jane did her work in the '80s, late '80s and '90s. I myself am older than that, and I think that to some degree, this notion of the social pressure that said that computing was really for young men and not young women—it's actually as much a symptom as it is the cause. Because I grew up in a time in the mid-'70s where there were women everywhere. This is a person who had a really large impact in my life; her name is Helen Spence. She was a professor at Michigan State University, and I show you a URL to look at her oral history. She taught me operating systems. In 1977 or 1978—I don't remember when—Helen was my operating systems teacher. The interesting thing about how Helen taught operating systems was she made it fun. I really had fun. I encountered my first autograder in Helen's class. She had made a piece of software that she called the HMS 5050, which itself is both Helen Spence and I think it's "Her Majesty's Ship" at the same time. What she did was she built an operating system simulator in Fortran, and our job as students taking the class was to build functions and subroutines that would implement the tasks and the algorithms that operating systems need to do. You'd run your program over and over and over again until you had written a successful operating system. She wrote an autograder that would do things to your program and then measure whether or not you knew how to build an operating system. It was just a natural thing to have females as faculty members, and it was a lot more fun in the field. I have my own theories that I think complement Jane's theories as well, but I'll leave it here—that's a TED Talk for another day as to gender and computing. Right now I'm just acknowledging it and giving you some resources to read and reach your own conclusions.

If you look at everything I've done since 2012 in the free online education space, you'll notice that every course I've ever created has the words "for everybody," and that's not just a marketing thing; that's because it's my philosophy. If you've taken some of my classes like Python for Everybody, Django for Everybody, Web Applications for Everybody, PostgreSQL for Everybody, and now C Programming for Everybody, I try to build a course where I spend time thinking about how not to create the clubhouse that Jane talks about. That is, I want you in the club; I want everybody in the club. I don't want it just to be a club for the super geniuses. Part of why I'm building an entire curriculum is to perhaps just make a new club, and that is Programming for Everybody Club. I think once you become a great programmer, I think that's a good time to study computer science. Perhaps after we teach everybody programming, then we can teach everybody computer science. But again, that's a TED Talk for another day.

So on to the course: C Programming for Everybody. I'll just say that C is the most important programming language you're going to ever learn. It should never be the first programming language taught to any students. You will likely never write a line of C in a professional context in your career. I'm not teaching you C so that you can go be a professional C programmer. I'm teaching you C so you can be a professional Java programmer, really. But if you learn C at the right time in your learning journey, it's a necessary step on the path to becoming a master programmer. It's an important step because I can't teach you Java if I hadn't already taught you C. I have to explain how Java works in terms of what you're going to learn in this class.

This class is not just like "get a C certificate and go make lots of money," because I don't think that this certificate's going to make you a lot of money. But I do think this certificate is going to unlock the future of you as a programmer. Please be patient with this material; do not rush it. It's an online class. I guarantee that you can search for solutions to every programming exercise that I create—I don't change them that much, so the solutions are out there. If your goal is to game it and just search for solutions to programming, go ahead, finish the class, congratulations. But you have just taken the opportunity to learn from yourself. You didn't trick me; I didn't lose anything by you searching for and just pasting in solutions to programs. Each exercise from beginning to end is trying to take you a little tiny step further down your understanding. The easy exercises in the beginning, even if I have a bunch of them, they're there to prepare and strengthen you for something much more challenging in the course. If you start pasting in solutions in the beginning of the course, you have no chance in the end of the course, and you're just going to be pasting in solutions. When you do that, you'll have only wasted your time.

I look forward to you taking the rest of this course. I look forward to you telling me if I'm right in my instinct about how important this is for you, especially after you take a few more classes and find your way to being a professional.

That BABS—bunch of smart people—I call it 1,200 PhD-level people in Murray Hill in basically one giant building. That's a lot of people rubbing up against each other, and they're all doing technical kinds of things. The environment did not tell people what to do; it was "go do your thing, and once a year, one side of one piece of paper, tell us what you did, and that'll determine how much money you get next year." But it was a very long cycle. The one extra thing is that it was a problem-rich environment, and so there were things that you could work on, and there was this very gentle gravitational drift towards doing something that somebody else might care about. Lots of people—you know, who cares what other people think, I'm going to do my stuff—but I think most people got some reward, psychic reward, from "I do something, I give it to you, and you say that was great, and then you say 'but' and you tell me all the things that aren't yet great." That kind of thing was very common at the Labs because AT&T at that time basically supplied telephone service to most of the United States—millions of people, all kinds of interesting problems in and around communications. No matter what you were interested in, there'd be some part of AT&T that could probably make use of that. That was part of it, but then there was the external world as well—the research community. Bell Labs was just part of the academic research community, so they had outlets, and the Labs was perfectly happy to have people do either. All of that, I think, worked out really very well, and it helped to have stable funding because basically at that point, if you made a long-distance phone call in the United States—remember the concept of "long distance"? If you made one of those calls, a tiny slice of the revenue of that financed Bell Labs with the charter of "make the service better, and we won't worry about the details of how you do that."

At the time, there was a lot of interest in programming languages. This all came out of the Multics experience—where people at Bell Labs and of course the folks at MIT had realized that writing things in a high-level language made sense. Then the question is, what's the high-level language? They started with PL/I, which in the abstract sounded like a good idea and in reality was a horrible idea because it was a horrible language. Martin Richards from Cambridge University had this language called BCPL, and he had spent—if I understand it correctly—a sabbatical year at MIT; planted the language in some sense. It was much simpler, much cleaner, much better suited to systems programming kinds of things than any version of PL/I would have been. The people at Bell Labs—Ken Thompson, Dennis Ritchie, and so on—had gotten some experience with high-level languages as suitable for writing lots of different things. BCPL wasn't a suitable thing for modern machines because it was typeless, and newer machines clearly were coming on stream that would have types like bytes and integers and maybe bigger things. At some point, Ken did a lot of experimenting with simpler versions even of BCPL, particular one called B, which was an interpreted language—no compiler. That was again expressive enough that people started to like it, and that's sort of where I started in on this. I'd written bits of PL/I—it was awful. I'd written Fortran—better. B was sort of nicer to use, but it was still typeless and an interpreter as well, so it wouldn't be terribly efficient. With the PDP-11 in the offing—and I don't remember the exact timing here—it was clear that a version of something that felt sort of like B but which had some mechanism to include types so that you could talk about characters or integers was going to be the way to go. That's where Dennis picked up and started developing the C language and the compiler to go with it, and so on.

Portability was very much on people's minds at that time because although the core Unix work was done on the PDP-11, there were other machines at the time that were in the same equivalence class—Interdata had a couple, 7/32, 8/32 numbers like that, and I think there were probably HP machines as well and ETA. The other thing that was in some ways harder was that there was the big, big mainframe kind of computers that were used by the local computer center, and these were fundamentally stripped-down versions of the Multics machines—there were GE 635 kind of things. Those were big, clunky, word-oriented machines—effectively IBM 7094s cleaned up a bit. Getting something that would compile sensibly for those machines that really didn't have characters in a language which had become what it was so it could manipulate characters—I think there was a bit of a strain there. But that portability—how do you get the same language to work on different computers? Dennis's original compiler really was targeted at the PDP-11, and Steve Johnson came along with the Portable C Compiler, which basically separated the front end—okay, let's recognize the language, let's build some intermediate structure, and then let's generate code for different kinds of machines.

I had written a tutorial on B because I thought it was interesting, maybe I can tell other people how to use it. When C started to be used and I became somewhat better at using it, I basically repurposed the B tutorial, brought it forward, and made the C tutorial out of it. I used C for all this essentially—all the software that I was writing at that time—and kind of liked it. It was good, it was a nice match for the way people think about computing, I think, but also a very nice match for the actual hardware of the time. You could imagine what the compiler was doing; all of it was clear, efficient, expressive, and nicely matched to everything around it. Somewhere in probably 1977, early-ish, I coerced Dennis into writing a book about it. First edition came out in '78, and at that point the language was pretty reasonable. The book, I think, was right on the cusp of structures being fully part of the language or not—a bit of overhang there, and I don't remember, but I think probably they were not quite but awful close. Since Dennis was doing both compiler and book, it was at least a consistent viewpoint. Question: can you pick up a structure as a unit and pass it around, or do you have to do something special? I think that's a milestone, and then the next one is probably the 1988 book and the development of the ANSI C standard—the first standard—which is essentially again about the same time. I think those are the ways I measured, and at that point—call it 1988, give or take, just before you encountered it—C was probably just fine for anything you might reasonably want to do. This is probably heresy or something, but I don't think that the changes in evolution since then have bought enough in some sense.

Welcome to C Programming for Everybody. My name is Charles Severance, and this is my reading of the 1978 C programming book written by Brian Kernighan and Dennis Ritchie. At times, I add my own interpretation of the material from a historical perspective.

## Chapter Zero: Introduction

C is a general-purpose programming language. It has been closely associated with the Unix system since it was developed on that system and since Unix and its software are written in C. The language, however, is not tied to any one operating system or machine, and although it has been called a "systems programming language" because it is useful for writing operating systems, it has been used equally well to write major numerical, text processing, and database programs.

C is a relatively low-level language. This characterization is not pejorative; it simply means that C deals with the same sort of objects that most computers do, namely characters, numbers, and addresses. These may be combined and moved about with the usual arithmetic and logical operators implemented by actual machines. C provides no operations to deal directly with composite objects such as character strings, sets, lists, or arrays considered as a whole. There is no analog, for example, of the PL/I operations which manipulate an entire array or string. The language does not define any storage allocation facility other than static definition and the stack discipline provided by the local variables of functions; there is no heap or garbage collection like that provided by ALGOL 68. Finally, C itself provides no input/output facilities; there are no `read` or `write` statements and no wired-in file access methods. All of these higher-level mechanisms must be provided by explicitly called functions.

I would note that the lack of a heap or garbage collection feature in C is both one of the great strengths of the language and at the same time is likely the reason that the average programmer will never develop or maintain a major C application during their career. C provides a simple feature using `malloc` and `free` functions that allow a programmer to request a certain amount of memory be allocated dynamically, use the memory, and then return the memory to the C runtime library for reuse. For example, to convert a JPEG image to a PNG image, our application will read the JPEG data into memory, then convert the image into a PNG image in memory, and then write the PNG data out to a file. We don't know how large the images will be in advance, so we request whatever size we need from C and then give it back when we're done. The term "heap" refers to the memory that C manages on our behalf when we need to borrow a bit of memory and give it back later.

There are a couple of issues with a simple heap implementation. First, if we forget to call `free` when we are done with a memory, we have created a memory leak and our program will eventually run out of memory and abort. C places the onus of giving back any dynamically allocated memory on the programmer. Modern languages like Java, JavaScript, and Python keep track of when we stop using dynamic memory using a dynamic memory layer that can automatically reclaim the memory. The more difficult problem is after a series of calls to `malloc` and `free`, the heap space becomes fragmented and some cleanup is needed. This cleanup is called garbage collection. Efficient memory allocation and garbage collection has been the subject of decades of computer science research. The Java language has built an increasingly effective garbage collection approaches over the years. Kernighan and Ritchie, in one simple paragraph, define most of the problem as out of scope for the C language, which makes it a bit challenging for us to make good use of dynamic memory allocation in C. But when we do it properly, it performs very well.

If you are currently using a language like Java, Python, or PHP, every time you create a new string through concatenation without thinking about memory allocation, remember to appreciate the decades of work by computer scientists that made it easy for you. Kernighan and Ritchie knew that garbage collection was difficult, so they left it out of the C language and put it into a runtime library.

Back to Chapter Zero: Similarly, C offers only straightforward single-thread control flow constructions: tests, loops, grouping, and subprograms, but not multi-programming, parallel operations, synchronization, or coroutines. Though the absence of some of these features may seem like a grave deficiency—you mean I have to call a function to compare two character strings?—keeping the language down to modest dimensions has brought real benefits. Since C is relatively small, it can be described in a small space and learned quickly. A compiler for C can be simple and compact. Compilers are also easily written using current technology; one can expect to prepare a compiler for a new machine in a couple of months and to find that 80% of the code of a new compiler is common with existing ones. This provides a high degree of language mobility. Because the data types and control structures provided by C are supported directly by most existing computers, the runtime library required to implement self-contained programs is tiny. On the PDP-11, for example, it contains only the routines to do 32-bit multiplication and division and to perform subroutine entry and exit sequences.

Of course, each implementation provides a comprehensible, compatible library of functions to carry out input/output, string handling, and storage allocation operations. But since they are only called explicitly, they can be avoided if required, and they can also be written portably in C itself. Again, because the language reflects the capabilities of current computers, C programs tend to be efficient enough that there is no compulsion to write assembly language instead. The most obvious example of this is the Unix operating system itself, which is written almost entirely in C. Of 13,000 lines of system code, only about 800 lines at the very lowest level are in assembler. In addition, essentially all of the Unix application software is written in C. The vast majority of Unix users—including one of the authors of this book—do not even know the PDP-11 assembly language.

I would note that in this preface, the authors are carefully explaining the fact that many of the well-established programming languages of the 1960s and 1970s like Fortran, COBOL, Pascal, ALGOL, and PL/I were solving many of the use cases that were needed by us programmers by adding syntax to the languages. The creators of C and Unix were advocating for a more minimal set of programming language constructs and more reliance on calling functions in provided runtime libraries to meet programmer use cases. It may have seemed a strange approach for experienced programmers in the 1980s, but over time it has allowed C to expand to meet a very wide range of programmer needs without requiring major revisions to the core language or compiler.

Back to Chapter Zero: Although C matches the capability of many computers, it is independent of any particular machine architecture, and so with a little care it is easy to write portable programs—that is, programs which can be run without change on a variety of hardware. It is now routine in our environment that software developed on Unix is transported to local Honeywell, IBM, and Interdata systems. In fact, the C compilers and runtime support on these four machines are much more compatible than the supposedly ANSI Standard version of Fortran. The Unix operating system itself now runs on both the PDP-11 and the Interdata 8/32. Outside of programs which are necessarily somewhat machine-dependent like the compiler, assembler, and debugger, software written in C is identical on both machines. Within the operating system itself, the 7,000 lines of code outside of the assembly language support and the I/O device handlers is about 95% identical.

As a note: before Unix and C, if you were running the vendor operating system and writing in the best language for systems like the PDP-11 and Interdata 7/32, the user experience was completely different. Today we take for granted that we expect to be able to download the same application for Windows, Mac OS, or a Linux system. Even in the 1970s, those that were using Unix and C could write code once and move it between two hardware platforms and expect that it would work with no or relatively few changes.

Back to Chapter Zero: For programmers familiar with other languages, it may prove helpful to mention a few historical, technical, and philosophical aspects of C for contrast and comparison. Many of the most important ideas of C stem from the considerably older but still quite vital language BCPL, developed by Martin Richards. The influence of BCPL on C proceeded indirectly through the language B, which was written by Ken Thompson in 1970 for the first Unix system on the PDP-7. Although it shares several characteristic features with BCPL, C is in no sense a dialect of it. BCPL and B are typeless languages; the only data type is the machine word, and access to other kinds of objects is by special operators or function calls. In C, the fundamental data objects are characters, integers of several sizes, and floating-point numbers. In addition, there is a hierarchy of derived data types created with pointers, arrays, structures, unions, and functions.

C provides the fundamental control constructions required for well-structured programs: statement grouping, decision-making with `if`, looping with termination test at the top using `for` and `while` or at the bottom using `do`, and selecting one of a set of possible cases with `switch`. All of these were provided in BCPL as well, though with somewhat different syntax. That language anticipated the vogue for structured programming by several years.

C provides pointers and the ability to do address arithmetic. The arguments to functions are passed by copying the value of an argument, and it is impossible for the called function to change the actual argument in the caller. When it is desired to achieve call by reference, a pointer may be passed explicitly, and the function may change the object to which the pointer points. Array names are passed as the location of the array origin, so array arguments are effectively called by reference. Any function can be called recursively, and its local variables are typically automatic, or created anew with each invocation. Function definitions may not be nested, but variables may be declared in a block-structured fashion. The functions of a C program may be compiled separately; variables may be internal to a function, external but known only within a single source file, or completely global. Internal variables may be automatic or static; automatic variables may be placed in registers for increased efficiency, but the `register` declaration is only a hint to the compiler and does not refer to specific machine registers.

C is not a strongly typed language in the sense of Pascal or ALGOL 68; it is relatively permissive about data conversion, although it will not automatically convert data types with the wild abandon of PL/I. Existing compilers provide no runtime checking of array subscripts or argument types, etc. For those situations where strong type checking is desirable, a separate version of the compiler is used; this program is called `lint`, apparently because it picks up bits of fluff from one's program. `lint` does not generate code but instead applies a very strict check as to as many aspects of the program as can be verified at compile and load time. It detects type mismatches, inconsistent argument use, unused or apparently uninitialized variables, potential portability difficulties, and the like. Programs which pass unscathed through `lint` enjoy, with few exceptions, freedom from type errors about as complete as do, for example, ALGOL 68 programs. We will mention other `lint` capabilities as the occasion arises.

I would note that separately checking for things that might be wrong into the `lint` program keeps the C compiler simple and easy to port to a new computer. The `lint` program was naturally a very portable text processing application. While there's some overlap between a `lint` program and a compiler, over time there's quite distinct research and expertise in how to `lint` versus how to compile. Modern `lint` programs look at programs in far more detail than most compilers. Separating concerns of `lint` and the C compiler also allow `lint` programs to use more memory and take more time to execute than compilers, since the typical developer might use the compiler many times per day and run `lint` less often. It was nice for the compiler to run quickly and make light use of computer resources. We call this idea of building two smaller complementary programs that each specialize in one task "separation of concerns," and it is an important principle in computer science. By keeping each component simple and focused, we can more easily build, test, and verify each component. Unix and C showed the benefits of taking a many-small-components approach to solve an overall set of problems.

Back to Chapter Zero: Finally, C, like any other language, has its blemishes. Some of the operators have the wrong precedence; some of the syntax could be better; there are several versions of the language differing in minor ways. Nonetheless, it has proven to be an extremely effective and expressive language for a wide variety of programming applications.

The rest of this book is organized as follows. Chapter 1 is a tutorial introduction to the central part of C. The purpose is to get the reader started as quickly as possible, since we believe strongly that the only way to learn a new language is to write programs in it. This tutorial does assume a working knowledge of the basic elements of programming; there is no explanation of computers, of compilation, nor the meaning of an expression like `n = n + 1`. Although we have tried where possible to show useful programming techniques, the book is not intended to be a reference work on data structures and algorithms; when forced to make a choice, we have concentrated on the language.

Chapters 2 through 6 discuss the various aspects of C in more detail and rather more formally than does Chapter 1, although the emphasis is still on working examples of complete useful programs rather than isolated fragments. Chapter 2 deals with basic data types, operators, and expressions, and Chapter 3 treats control flow: `if-else`, `while`, `for`, etc. Chapter 4 covers functions and program structure, external variables, scope, and so on. Chapter 5 discusses pointers and address arithmetic, and Chapter 6 contains the details of structures and unions. Chapter 7 describes the standard C I/O library, which provides a common interface to the operating system. This I/O library is supported on all machines that support C, so programs which use it for input/output and other system functions can be moved from one system to another essentially without change. Chapter 8 describes the interface between C programs and the Unix operating system, concentrating on input/output, the file system, and portability. Although some of this chapter is Unix-specific, programmers who are not using Unix systems should still find useful material here, including some insight on how one version of the standard library is implemented and suggestions on achieving portable code.

Appendix A contains the C Reference Manual. This is the official statement of the syntax and semantics of C, and except for one's own compiler, the final arbiter of any ambiguities and omissions from earlier chapters. Since C is an evolving language that exists on a variety of systems, some of the material in this book may not correspond to the current state of developments for a particular system. We have tried to steer clear of such problems and warn of potential difficulties; when in doubt, however, we have chosen generally to describe the PDP-11 Unix system, since that is the environment of the majority of C programmers. Appendix A also describes implementation differences on the major C systems.

This recording of Chapter Zero of the 1978 C programming book written by Brian Kernighan and Dennis Ritchie is part of my C Programming for Everybody course, where I teach C from a historical perspective. My name is Charles Severance, and I'm the teacher of the course.

Hello and welcome to C Programming for Everybody. I'm Charles Severance and I'm your professor for this course. In this lecture, we are going to do a very rapid translation from Python to C. As I've shown you in our earlier lecture, C is kind of like the mother tongue of advanced programming languages. Python itself was written and still is written in C, and Python is deeply influenced by C even though the syntax looks very different. If you've taken all my other classes, you will have seen PHP, you'll have seen JavaScript, and to some degree even CSS takes some of its inspiration from the syntax of C.

I'm not intending for this to be your first programming class. I intend for you to be an expert in Python—well, not expert, but certainly I'm not going to tell you what an `if` statement is; I'm not going to tell you what a variable is. I'm just going to tell you how to use variables in C and how to use `if` statements in C. That's why a solid foundation of Python—not wizard, but solid foundation—is essential. Frankly, I would rather that you learned a bit of PHP, some JavaScript, and all this other stuff before you come to C. I think C programming is not the first class that you should take, but instead it is your gateway to the advanced work that you're going to do. I think C is very, very important; I just don't think it's your first programming class.

You might think Python and C are not very different. Although Python is written in C, Python has whitespace that is part of its syntax; C whitespace is ignored. I do like C better in that Python is very object-oriented. If you read an article I wrote on Quora, you'll see I rank all my languages, and I put JavaScript and Python as the most object-oriented languages; Java is a little less object-oriented; and C is like the least object-oriented. C is not object-oriented at all.

Python has wonderfully convenient data structures in the form of lists and dictionaries. PHP has arrays, and JavaScript has objects—all beautiful, beautiful stuff. Fair object-oriented structures. Python and C—C does not. It's fast, it's efficient, it's powerful. It's got structures and pointers, and by golly, you will use them. They're not convenient, but they are scorchingly fast. By the time we're done with all this, we will see how to use structures and pointers to build lists and dictionaries. We will follow down the path of building Python. You'll see a common theme throughout this class of how Python achieves what it's trying to achieve by writing C.

Python has automatic memory management to the point where if you've been a Python programmer, a PHP programmer, a Java programmer, or a JavaScript programmer, you probably don't even know what memory management is. Well, you're going to by the end of this class, and by the end of this class you're going to be able to see how Python automates memory management for you. Python was written in the '80s and C was written in the '70s. In many ways, I see Python as a convenience layer that was built on top of C. C programmers look at C—it's great, it's great, it's great—if we just had this layer of easiness on top of it, then things would be better. That's what Python is.

Python also introduced quite different syntax to make indentation required because they thought it was a good idea. We could argue one way or the other. I'll tell you, when I'm writing a million lines of code, whitespace is not to me a good way to have syntax.

We're going to look at C through a Python lens and we're going to learn by example. Now, most of the time I tell you, "Don't copy and paste, don't cheat, don't look for solutions." This lecture is the exception to that rule. I've written this lecture as a Rosetta Stone. It's just a little tiny bit of connection to what you already know in Python to what you're going to do in C. I'm not intending at this point for you to build your own stuff based on reading a book. I actually just want you—and if I give you assignments to do these particular things, I really do want you to just watch this lecture, grab the PowerPoint, and feel free to cut and paste from my PowerPoint into my assignments. This is—I don't know if you've ever seen it where the mama tiger is teaching a baby tiger how to hunt, and the mama tiger goes out and gets a something or other and brings it back and puts it near the baby tiger and lets the baby tiger chase it. That's kind of what I'm doing. I'm the mama tiger, and I'm giving you some C code and I'm putting it right in front of you. Then I want you to take that C code and I want you to run it and play with it and understand it.

I'm not expecting in this lecture that you're going to derive it, that you're going to sort of somehow read the textbook, look at a problem, and solve the problem. That's later. That is absolutely later. This is the beginning. This is trying to make connections—conceptual connections—to the complex knowledge you have about Python to little places where you can hook things on to in C. The idea is to go through it quickly.

I do assign some of these as programming exercises. It's intended—my intent is that you'll watch the lectures and just work on the code at the same time. I'm not trying to test what you learned; I really want you to watch and listen and type. That's how we learn. You could cut and paste it, or you could type it, and you could type it one piece at a time. The mere act of you typing, even though you're just looking at a slide and typing it in at this point in the course—that is the learning objective of this lecture. Now, that whole rule of just typing code in that you're looking at from someone else—don't do that forever. Later, I want you to do things like synthesize what you learn in the book, synthesize it, struggle through it, figure things out, and do the assignment yourself. So don't go searching if you want to gain maximum benefit. If you're just in the biggest hurry of all, just go ahead and search. But please, if you want benefit from this class, don't cheat yourself.

There's a lot of similarities that I'm not going to cover. You can go read the textbook—like the plus, minus, asterisk, slash, and percent. Hey, probably when you were learning Python, you're like, "Whoa, what's this percent thing and why did they choose percent?" The answer is that's what C chose. Modulo is just percent in all these other languages because they flipped a coin in C and decided percent was modulo. The comparison operators, the assignment operators—equal sign, which means that the equality operators got to be double equals, exclamation equals, less than, greater than, less than or equal—all that stuff's the same. Variable naming rules the same: you start with a letter or underscore, then numbers, letters, and underscores, and case matters. Both languages.

`while` loops, the concept of `break` and `continue`—which you know some people get all worried about—I love `break` and `continue`. If you've taken my other courses, you'll see when we talk about it in C, I love `break` and `continue` in C too. Maybe that's because I learned C first, and I just love `break` and `continue`. Okay, enough about that. I love `break` and `continue`.

Constants—about the only thing that's really different in constants is like strings and characters and booleans. Strings and characters are like the biggest thing in the beginning. Both have `int` and `float` and `char` and `byte`. Now again, `byte` and `string` and `char` are not the same thing. C has no `str` class, which is the string class, list, or dictionary. Python has no concept of `struct` or `double`. In a sense, you could think of Python's `float` as really C's `double`. By the time Python was written, the notion of shorter floating-point numbers is less critical.

There are some differences. A lot of this I think was in the design of Python trying to be a little less obtuse and a little more convenient. For me, it's annoying. I write the C versions of the operators like `&&` and `!` (we call that bang) or `||`. In Python, they're all convenient—we use the words `and` and `or`. But okay, whatever.

In C, we have a `for` loop, but it's an indeterminant loop. If you remember the definition from Python for Everybody, a determinate loop is one that you have to examine to see if it's got infinite loop, whereas in Python if you say `for x in some_list`, you're going to go through the whole list—it's a determinate loop; it only runs until that list is exhausted. C does not have such a thing. It just every loop has got a condition to finish it. We write loops like `for (i = 1; i <= 100; i++)` or 0 to 99—we write them and you can look at them and say, "Yeah, that's not an infinite loop." It's just technically you have to look at the loop to make sure that you haven't inadvertently made it an infinite loop.

There's no predefined `True` and `False`. I find this really like, "Wow, couldn't they get `EOF`?" Capital `EOF` for end-of-file. `None` and `NULL` are similar concepts but quite different. `None` in Python is its own type; `NULL` is the number zero that's cast to be a pointer to nothing. `None` is like specially marked empty; `NULL` is a zero. We'll get there. We'll get there.

Strings and character arrays—for a while you can kind of pretend that character arrays in C are mostly like strings. Like when you throw a constant and you pass it to a function, they kind of look the same. But once we start working with them, you'll see they're very, very different. That's kind of the first fun part of the first part of this class—strings are now your responsibility. There's no help. C of course has no list or dictionary, and Python has no concept of like tightly packed data, which is what structures are, and doubles and floats.

Here we go. Let's get started. Let's see if my pen is working here.

What we're going to see is on one side we're going to see some Python and on the other side we're going to see some C. This is just talking about output. This is Python 3 of course, and so we have a `print` function and it takes any number of parameters. One of the things you'll notice about the `print` function is like "Hello space World"—well, that's part of this constant, but `answer` comma 42 puts a little space in between `answer` and 42 in the output. If you want to suppress that kind of automatic addition of spacing, you have to maybe concatenate things together or some other trick. The `print` statement automatically knows if it's got a string or a float or an integer, and it just does things kind of all automatically. If you want to see something, usually you just `print` it.

So let's take a look at the compare and contrast. First off, you pretty much are going to have to start every one of your C programs with `#include <stdio.h>`. Comments are different. Python comments are pound sign to the end of the line. C comments are `/*` across multiple lines to `*/`. Everything in between there—that can be multiple lines. Later versions of C also add the what's called the C++ style of comments, and JavaScript uses those as comments, which is the double slash. When you're writing, you probably can use double slash in the C that you're using, but I'm kind of being strict and so I'm pretending I'm in 1978, so I'm not using that C++ style comment. Again, that came from C++; it didn't come from JavaScript.

Some of you have taken Python classes where there's this like `if __name__ == "__main__"` and it calls this thing and it makes a function and calls it and indents everything one tab. They're really imitating C in that respect. I don't like that style. I think those people who do that in Python—I'm sure they have a good reason—but I think they're just like wishing it was C.

The definition of C code: a program starts when it starts running. It searches for a function named `main`. Later we'll see that this function can actually have arguments, and it returns an integer as to the success or failure. Really, `main` is a function. That first line there, `int main() {`—that is the definition of a function that happens to be named `main`.

Then we have `printf`. Now again, if you learned Python 2, in Python 2 there was a `print` statement; in Python 3 there is a `print` function. Here we're using a Python 3 `print` function. C never did the statement, so C decided—as we'll talk about later—to not have any input/output, any reading or writing, in the language itself, but instead put them in standard libraries. That's what this `#include <stdio.h>` is saying: "Okay, I'm going to do some I/O here, input/output, so include the C input/output library."

`printf` takes as its first parameter a string. The other thing you see in C is you can't use single quotes for long strings. Later we'll see single quotes, but in C there's a major difference between single quotes and double quotes. Single quotes are single characters, and double quotes are a character array—not a string, character array. The other thing is things like the end of line. In Python, the newline is added implicitly. In C, you have to add it explicitly. That's basically saying print "Hello, World" and then go to the beginning of the next line.

Now, this first parameter is actually not just a string; it's a string with embedded format codes that start with percent. `%d` says there is a corresponding integer number and I want you to convert that into a string and print it out. I guess I should probably just erase some of this so it says "answer" and then a number. You can have more than one of these things and then they match. That says there's an integer as another parameter. So you can have one parameter, two parameters, etc.

For beyond one parameter, like in this one `%.1f`, that corresponds to this first floating-point number, and this `%d` corresponds to the integer one. You have these percent things. We will learn that these percent things have a language unto themselves in Chapter 7. This is basically saying please print me a floating-point number with only one digit of precision. `%.1f` says print a floating-point number. If we want a string, it's `%s`. But this really "Sarah" here—double quote "Sarah" double quote—is a character array, and it's actually not five characters but six because there is always a terminating zero character at the end. `%s` says the parameter needs to be a character array and properly terminated by an end-of-string indicator, which is a zero character.

That's this. It's pretty simple, but we got a lot of stuff to cover here. This is the Rosetta Stone. It's more complex than C? You have more control; you're doing things more explicitly, and it's not doing it for you automatically.

Let's take a look at a simple number input, and you'll see that some of these things come from my Python for Everybody class. This is the famous US floor to European floor elevator inverter. We're going to print something out. One thing about C is that you've got to declare all your variables. Python is sort of a typeless language; it's increasingly getting more typy, but it's a typeless language. We have to declare that we're going to have two variables, `usf` and `euf`, and they're going to be integers. We print the statement about the difference—the only difference there is we have to put the `\n` in; otherwise it won't automatically do that. Then we have this I/O routine again coming from `stdio.h` called `scanf`. Its first parameter, much like `printf`, is actually a formatting string. What this says is: read for a little while, find me a number; as long as it seems like a number, keep reading and turn that into an integer and give it back to me. It actually has got some scanning built into it, and it reads until it finds a non-digit and then stops and says that's the number.

It turns out in C, the way you could type a lot of different things here—we won't go into that too much detail; we'll hold that until Chapter 7. But the idea is it doesn't work exactly the same, although this `input` in Python reads a line. Now again, I got this little note here: if you recall, in Python 2 there was an `input` and a `raw_input`, and `raw_input` was what read a line—which I tended to use when I was teaching Python 2. `input` was a weird thing that had some kind of scanning thing going on, and it scanned and threw stuff away, and it grabbed something. It might go from multiple lines, and it was totally inconsistent, and it was worse than `scanf`. I was really glad when they just got rid of it in Python 3, and then they changed the name: what used to be Python 2's `raw_input` became `input` in Python 3. So the old `input` from Python 2 is kind of like homage to `scanf` in C, but it's not exactly the same. The reason it's not the same is the `input` in Python 2 was deriving the type of the data from what it encountered, so it might give you back a string, it might give you back a floating point—might go like, "Oh, that's dangerous." That's because the type of `usf` in Python here is determined—you can't pre-declare it. By the way, both the `input` and the `scanf` can write stuff that confuses it badly and causes it to blow up, but we're not worrying too much about that right now; we're just getting the basics done.

We read an integer, subtract one, print it out. Oh, I forgot to say this: Ampersand—call by reference and call by value. In Python, this is coming back as a function return, so it's really easy to assign it into `usf`. Whereas in C, we put these parameters on the `scanf` call and we have to say, "Oh, and by the way, I want you to change it." Ultimately, if we don't put Ampersand on it, it's what's called call by value, not call by reference. `&usf` is a way to tell C to actually give it the address of the `usf` variable rather than the value in the `usf` variable. That is a whole chapter that we will cover—like I think Chapters 4 and 5 will be all about the Ampersand and call by reference, call by value. We're way ahead, because I don't think Chapters 1 through 4 all they ever do is mention call by reference and then say, "Oh, that's in the future." I'm going to just say, "Oh, that's in the future." I will tell you that that Ampersand is really important and the code doesn't work without it because it is the way that C does call by reference for simple variables like integers and floats.

As you're going to see on the next slide, there's always an exception—string input.

Here we're going to do the "Hello Sarah" thing. We say "Enter your name:" and then `name = input()`. The beauty here in Python is `input` gives us a whole line, and then we just `print("Hello", name)`. You'll notice that there's like this little space that comes out automatically.

Switching over to C, we have included the library, we have the `int main()`, and then we have to declare a character array. There is no "make it a string." If this were Python, we could say, "Hey, let's make a string," but you can't. What's even more important is you got to tell it how long, which means that we could type too much stuff in here and blow our program up. That's one of the difficulties of C: the fact that arrays, including character arrays, have fixed length. They don't auto-extend. There is no auto-append in C. You can't say, "Oh, `name.append`"—you can't do it. Python, it's an object; it's not an actual array. Python, it's an object. `name` is a string object. Here, `name` is a character array with 100 elements. If you put 20 in, you'll be fine. If you put 80 in, you'll be fine. If you put 101 in, it's going to blow up. That's okay—that's why C is fast. We'll get to all that.

We print out a prompt and we say `scanf`, and we say in this case `%s`—give me a string—and you can put a limit on it. We're saying look, only read up to 100 characters. You'll notice there is no Ampersand on `name`, and that is because `name` is an array. When you put `name` in with no square brackets, no index operator, then you're passing the address of the beginning of the array. That is in a sense an Ampersand—that is the location of the beginning of a 100-character array. We're going to scan up to 100 characters into it. It really is roughly equivalent to the `input`. Then we just say "Hello %s" and `name` is the corresponding thing, and it says "Hello Sarah."

Now, a lot of what we did in Python for Everybody is read whole lines of input, and we tended to use string parsing of those lines—like we would trim the stuff off the end and then we'd split it and all these things. There's no good split in C, so we won't be doing too much of that. But it does help to understand how to read a whole line of input.

Now we're going to read something that doesn't have it—it has lots of spaces. We're going to read the whole line and we're just going to echo the whole line. "Enter line, read the line, print the line." Now we're going to have again, we have to declare how big of a string we're willing to take: `char line[1000]`. The prompt by now should be pretty easy. We have a really weird look: `%[^\n]1000s`. Well, if you took Python for Everybody and you remember Chapter 11, regular expressions, that should look familiar to you: open bracket, caret, backslash n, close bracket says "match any character that's not a newline." That says scan up to the end of a line or until you hit a thousand characters. That's what `%[^\n]1000s` means as the first parameter to `scanf`: read a whole line, but stop at a thousand characters. Then of course `line` is just the parameter, and we print that thing out.

A lot of C programmers probably have never written this particular line of code, but it gives you a sense that there's a lot of sort of programmability and things like regular expressions that Python had—well, those are kind of an old concept. Those are 1970s concepts. This C language had that concept in it in 1970.

There's another way that's a little safer to do this, and these are the exact same thing, where this command `fgets`—`fgets` says put it into up to a thousand characters, looking for a newline, and reading from what's called standard input. In C, there are three basic files: one is the standard input, which usually is read through to EOF; standard output, which is where `printf` is going; and then there's a thing called standard error, which is where you send error messages that you don't want to go to the output. The input and the output—like if you're going to make a program to do uppercase, you would read your input, you would uppercase it, and then send it out. But if for example you encountered a character that you didn't want to copy and you wanted to send an error that says "I'm not going to copy," you wouldn't just send it to standard output; you actually send it to standard error. When you're running just on a terminal like in your command line, standard input is your keyboard, standard output is your screen, and standard error is your screen. You can see both the error messages and the output of the program. But if you're running sort of with redirecting input and output, you do tend to still see the error message on your screen and it doesn't end up hidden in some standard output.

In this case we're using `fgets`, which is part of the standard library, and we are saying read this from standard input. You'll see in a second when we read a file, `fgets` can read a file, and that third parameter is the file handle. But there are three predefined file handles in C programs: standard in, standard out, and standard error. They're all named `stdin`, `stdout`, `stderr`—their predefined constants in the C standard I/O library.

Now we're going to read a file. We do this a lot in Python: we get a file handle, it reads it. This might fail of course if the file doesn't exist. Then we got to add a nice determinate loop. Remember we talk about determinate loops, and this `for line in fhand`—it's so Python and it's so awesome and it's so expressive. I love it. I miss it. `line.strip()` takes the newline off. That's going to read the file, writes it out.

In C, we have to create a variable—we'll call it a thousand characters. In Python we could have any length of characters in our file and it would work. But in C now we're going to have to actually say we can only handle up to a thousand characters because we've declared the `line` variable we're going to use—we're going to read this in—has a thousand. There is an equivalent to the handle file. It's a type—it's defined in `stdio.h` as `FILE *`, which means it's a pointer to a file object. `hand = fopen("romeo.txt", "r")`. Those are two character arrays: `romeo.txt` and `"r"`. Actually, the `open` in Python is inspired by the `fopen` in C. That's because again, when they were writing Python, they were writing it in C: "Why don't we take an `open`?" All they did was make the `open` in Python be a little easier. We don't have any kind of `for` loop, so we have to write our own `while` loop here. We're going to call `fgets(line, 1000, hand)`, and `fgets` returns `NULL`, which is a constant that's defined in `stdio.h` if it reaches end of file. This basically is a loop that says read everything up till end of file, very similar to this `for line in hand`. Then we're printing it. Now I don't have to `strip` it because `fgets` actually takes the newline—that is the end of each line. In Python you would get double spacing if you didn't strip the newline at the end of each one of these little things. Each line, whereas the `fgets` is nice enough not to give us the newline. So there we go.

A counted loop. Now this honestly is not one of my favorite things in Python, but `range` is a generator that's going to generate the numbers 0 through 4. `for i in range(5)`—this is effectively kind of a dynamically generated set—and then we're going to print it. We're going 0, 1, 2, 3, 4.

In C, we of course have to declare that `i` is going to be an `int`, and the `for` loop has three pieces separated by semicolons. There's the initialization piece. PHP and JavaScript are the exact same thing, so if this looks familiar to you, that's because you took those classes. Congratulations. `for (i = 0; i < 5; i++)`—the initialization says before the loop starts, set `i` to zero. Then there is the middle part, which is the test whether or not the loop should run or continue to run—it's a top-tested loop. `i < 5` must be true or the loop won't run at all. But given that `i` is zero at the beginning, it's less than five, so it's going to run at least once. Each time through the loop, at the bottom after the loop is run, we're going to add one to `i` with `i++`, a post-increment operator. Again, that line of code—PHP, JavaScript, Java—all look the same, except PHP has dollar signs for variable prefixes, which yeah, bothers me, but it is what it is. Of course we have a block: curly brace open and curly brace close denote the block. Then we simply print the variable out. Both bits of code produce the exact same output.

If we get a little bit trickier, we're going to do a take an example from my Python for Everybody class and look at the max and min. Because we need to prime the loop, we're going to set our `max_val` to `None` and the `min_val` to `None`. We're going to do a middle-tested infinite loop: `while True`. We're going to read the input line—each line like "5", "29"—we're going to `strip()` it just because. We're going to check to see if it's the string "done"; if it is, we're going to `break` out of the loop. Then we're going to convert it to an integer. We're going to check to see if `max_val` is `None` or the value we read is greater than `max_val`; we're going to remember it. If `min_val` is `None` or the value we just read is less than `min_val`, we're going to remember it. When the loop finally reads all the way through, we're going to print out the maximum and the minimum.

This is pretty much the same code except we're using `scanf` with a `%d` format, input format, and scanning into the `v` integer variable using Ampersand to indicate that it's called by reference and to replace the current `v`. The rest of it the same: if it's the first one or we've got a larger one, we keep it; if it's the first one or we got a smaller one, we keep that one as well. We loop through and it all goes.

Now one thing: if we're using `scanf` as I mentioned before, `scanf` doesn't sort of stop at the end of lines; it keeps on going. If I have 5, 2, and 9, and again we have to use Ctrl+D or EOF here to finish this, or we have "5 space 2 space 5 space 9" and then EOF—it does the same because `scanf` is just looking for an integer. Its algorithm—we'll see this in Chapter 7—the thing that it does is like "get me an integer," which means throw away stuff that's not an integer. Away you go.

That's a slightly more chthonic version of this min-max using `scanf`. It doesn't suffer from the problem of using `gets` and having to worry about the size of the arrays—that's character arrays.

Here's a guessing game—it's one of my favorite applications. We have an infinite loop, the ultimate non-determinate loop—a loop that you got to examine to know that it's going to finish. In this particular one, we're just looping to EOF. You're using `try` and `except`—why? Because `input()` doesn't give you any return indication that it's hit end-of-file, so we just have to like have it blow up and then do an `except` and then jump out. We throw away the newline and then we convert the line to an integer. We say if `guess == 42`, "Nice work" and then `break`, which gets out of the loop. The `break` affects the loop, not the `if`. And then `elif guess < 42` "Too low," else "Too high." This is a classic multi-way `if` where we can have an `if`, you can have as many `elif`s as you want, and then an `else`.

We do the same thing in C. We're going to use the `scanf` pattern waiting till we see EOF. If the guess is 42, we print "Nice work" and then `break`. Now we have to have curly braces here because that is a two-statement block. If you're having more than one statement, you've got to do curly braces. Then `else`—this `else` matches up with that `if`—`else if (guess < 42) printf`. Now, modern programmers would tend to put curly braces even though this is only one line, but this `printf` is the statement connected to the `if`, and it does not need curly braces because what comes after an `if` is a statement or block of statements with curly braces. The same is true of its `else`—the `printf` is the single statement, so you wouldn't see curly braces here. I would write this with curly braces, but because the authors of the book are really very succinct, they tend to not put curly braces in. I'm calling your attention to that now.

A really important thing to call your attention to is the difference between `else if` and `elif`. The high-level what we're doing in C is not really a multi-way `if`; what we're doing in Python is truly a multi-way `if`—this `if`, `elif`, and `else` are really part of the same block of code. But this `else if` is two keywords. If you look at the first `if`, the first `if` has one block of code which is the `printf("Nice work")` and the `break`, and then the `else` clause of the first `if` is this entire block of code here, which is `if (guess < 42) printf` yada yada, and then another `else`. This is a block `if`, and in the `else` clause there is another block `if`. If you look at this, really the indentation of this stuff ought to be further in. The `elif` part in the `else`—that indentation should be further in. Now by convention, we don't de-indent; we don't add that indentation even though it's technically correct because this is an `else` and then there's one statement, and that statement is the `if`. We use this idiomatically all the time; it looks like a multi-way `if-else if-else`, but it's not—it's actually a further and further deeply nested `else` with an `if` inside the `else`, and another `else` with an `if` inside the `else`. We just don't indent it; we indent it by convention as if it were a multi-way `if`. You need to know this precisely when you are writing code, but I just want to point that out in case in the back of your mind you're like, "Why does Python call `elif` which is one reserved word, and why does C not have an `elif` but instead has an `else if`?" I think when Guido invented Python, he said, "Look, that's a cool convention; let's make it actually part of the language rather than an idiomatic use of the language."

Okay, enough of that.

Calling by value functions—this is pretty easy. There's no `def` keyword. You have the return value, the name of the function, and the parameters. Then of course before the curly braces, you have to have the type of the parameters. Those are not the type of the variables in the function; those are the type of the parameters. In Python you don't need to tell it what type they are; Python is kind of a flexible, typeless language. The type of a variable goes right along with it. You could be inside `mymath` and say "What kind of a thing is `a`?"—and `a` could be an integer, it could be a float, it could be whatever, could be a string, because that's an object and an object can have a type. Whereas `a` is just a number, and you have to tell it in C—that number that's coming in—it is an integer. If someone miscalls it in C, like put `6.0` here, it just blows up; doesn't work. I mean it might do something, it's just unexpected. There's no cleverness. Now there might be some checking; you might get a compiler warning that says, "How come it's an integer here and it's a floating point here? That will be dangerous," but it won't fix it for you and it doesn't automatically convert it. Whereas if you did this in Python, it would automatically convert. You have a far greater responsibility to match your types up.

Things like `return` statement pretty much functions the same. It was—you know the Python `return` statement is an imitation of the C `return` statement. You do have to declare your variable types that are going to be used temporarily inside the function. Scope-wise, this C is not outside. We will see later when we get to the functions chapter about external values and static values, etc. But the default scoping is that any variable that you declare inside of a function only lives inside the function. There is no `a`, `b`, or `c` in the main code. That's the same as how Python works.

That's a lot of Rosetta Stone. We talked about input/output, we talked about looping, we talked about reading a file, we've talked about strings which are really character arrays, we've talked about floats. Later, later, later, later, later, we're going to learn a lot. Chapters 5 and 6 are the crazy chapters, but we're going to play with how would we implement some of the things that Python strings, lists, and dictionaries handle. Before this course is over, we're going to come back and get inside the mind of what it would take to build Python using the C language. We'll see how structures, pointers, character arrays can be used to build string object, list object, and dict object. That to me is the learning objective of this course—not so much how to code C because it's your job, but what in C is necessary to make a higher-level language like Python or JavaScript or Java or C# work. We'll get to that before the end of the course.

It is a long course, and this was a long lecture. This takes some time to absorb. Just zooming through this, you achieve nothing if you just do the homework without understanding. So take your time. I put the lines in this lecture—the lines of code are there very much on purpose. Every single one is trying to teach something. I hope you'll take the time to learn all this material.

Cheers.

Hello and welcome to Chapter One of Kernighan and Ritchie. My name is Charles Severance, and of course I'm your professor for this course that's about history. Welcome to this course. It's really part of a learning path. I don't think that C should be your first programming language, and I don't think it should be your last programming language. I have a whole series of courses that are all free and available online—both just on the web, on places like freeCodeCamp, Coursera, and edX. The place that you're at in my learning path is C programming. We're not learning C programming to learn C programming; we're learning C programming to take a historical look at how computers work and lead into computer architecture. I'm not trying to teach you coding in C, but I am going to explain how computers work and things like how Java works using C as kind of a way to explain Java to you.

The outline of the textbook is a kind of typical computer science textbook where it starts off easy and then whoa, everything goes pretty crazy. Chapters 1 through 4—and we're on Chapter 1 right now—is mostly syntax and it's just another programming language. Especially if you know a little bit of Java or a little bit of PHP or a little bit of JavaScript, some of that syntax is going to be like "Whoa, of course this is familiar." The answer is that's because all those languages came from C. It kind of feels like just another programming language except that arrays are not lists and character arrays are not strings, and character arrays kind of look like strings but they don't work like strings, and you can get in all kinds of trouble. But other than that, once you sort of stop worrying about how long things are, pretend it's okay (which is dangerous, of course, when you write code), Chapters 1 through 4 feel a lot like just any other programming language. But then Chapters 5 and 6 are the valuable chapters of this book, but they also become a lot more difficult. Don't give Chapters 1 through 4 short shrift because 5 and 6 are going to just go whoo. Chapters 7 and 8 are just filling in detail, and 7 and 8 are not so critical—it just kind of fills in all the gaps. That's the outline of the book. Just expect that 1 through 4 is going to be smooth, and then 5 and 6 are going to be like "Now we're really getting somewhere."

Looking at Chapter 1: again, Chapter 1 sections 1 through 15 looks not that different than any other programming language that you've learned. Section 1.6 is arrays—static allocation arrays; you have to know how big they are when you declare them and you can't resize them until Chapter 5, at which point we'll start talking about dynamic memory and pointers and resizing. 1.7 and 1.8 are functions and parameters, and it's all called by value in this early phase. Called by reference is in Chapter 5 because we need to know about pointers before that, even though they use a little pointer syntax here and there in Chapter 1. Section 1.9 is character arrays—read this one closely because there is no string object in C; there's no objects at all in C. In Section 1.10, they talk about variable scoping between functions, and that feels kind of similar to other languages, and part of it is because other languages took their inspiration from C.

If we just take a quick look at C character arrays: we must understand that the size of the character array is at allocation time, and there is nothing auto-extended. If you write a `for` loop that goes off the end of the loop—like I've got where I have a character array that's 10 long and I write a loop that goes up to a thousand storing data in it—eventually the program will blow up. You can see that in Python you just add characters, whereas in C if you add characters beyond what is allocated, the system blows up. You probably heard me say more than once that the C language is probably responsible for 90% of the significant security holes in all of computing. This kind of code where you allocate an array and then you wildly go beyond it ends up making it so that people can inject things into operating systems and routers and all kinds of things. This is why we don't use C to write programs. I mean, here we are on the first page, Example 1 of Chapter 1—this is why we don't write C very often, or if we do, we have to be really careful at reviewing it and making sure that it's right. It's really fast, but it's also dangerous.

String constants and character constants: strings and characters—in most languages (Java's a little different, but PHP, Python, and JavaScript treat single and double quotes roughly the same) they create string constants. That's a multi-character thing that has a length. C doesn't have a multi-character thing; it has an array of characters that has a zero character at the end of it. In C, single quotes are a single character and double quotes are a character array. A single double quote with one character in it is actually two bytes because it's the character and the string ending. Whereas in Python, a string has a length; it doesn't really have an ending character. There's a special character that we use for an ending in C. A character is a byte, which is a short integer—usually eight bits in most computers. You got to be real careful: you've got double quote things and single quote things. Single quote things in C are far more like integers and far less like strings. In Python, you just use them interchangeably—single quotes and double quotes.

Character sets: the `char` in C is like a number; it's a tiny number—it's eight bits long, so you can go from 0 to 255. The character representations depend on the character set, but quite often they're ASCII. You can just go look up an ASCII chart and figure out what the numeric representation of the letter 'A' is. In Python, we can actually see the ordinal position of 'A' by using the `ord` function—`ord('A')` returns 65. Python 3 strings are multi-byte characters that represent Unicode, and Unicode is much larger than 8 bits—I think Unicode is 32 bits. UTF-8 is a way to represent Unicode, and Unicode is a 32-bit character set. If you say what is the character, the integer equivalent of the character "smiley face," you see that it's 128,512, and that's in a space of 32-bit—it's a 32-bit integer, and that's the character point within that 32-bit integer that represents smiley face. In C, there is no smiley face—you can't represent it unless you put a bunch of libraries into it—but the normal out-of-the-box C can't represent a smiley face. It can represent an uppercase 'A'. You can say what is the 'A', and you'll notice we're printing it out with a `%c` and a `%d`, and it's the same thing. If you print a character out as a character, it's an 'A'; if you print it out as an integer, it's 65. We don't even need an `ord` function because character constants are really integer constants in the ASCII character set. Just understand that every time you see single quote 'A' single quote, think of it as an integer—as a number that happens to be conveniently looked up for you by the C compiler.

You can take a look at the ASCII character set and you can go look at uppercase 'A' and you see that its decimal equivalent is 65. You also see in this table that its hexadecimal is 41 and its octal is 101. It's binary—its actual bits—are one bunch of zeros and a one. The reason we like octal and hex as programmers is it's easier to convert directly one without having converting from decimal requires like divisions and modulo and stuff like that, but converting from octal or hex to binary is direct on a digit-by-digit basis. I can convert an octal digit to a set of binary digits just by looking at each digit in succession. When we're printing out and we want to be able to understand what the raw bit pattern is of some data, we tend to print it out in hex or in octal so that we can quickly figure out what bits are set inside that value.

Strings in C are not strings; they are arrays of characters and there is no length. You can ask Python what the length of a string is, and the string knows its length. In C, you can ask what the length of a string is, but it turns into a `for` loop that scans until it finds the end of the string. The end of the string is a special character which is `'\0'`, which is zero—I mean it's literally the integer zero. You have characters that are non-zero and then you have a zero character, and the length is how many characters are in this array up to the end. Now that is different than the allocation. You can have—in this case I have an example of a six-character array and I put six things in it—it's all full. I could have terminated it like you notice I say `x[3] = 0`; it's still got six characters in the array, but now the end of the string in that array—the end of the character sequence in that array—has a zero at position 3 (and of course arrays start at zero). You see the first three characters and the third one is an end, and that stops it from printing out. You got to allocate for the end of the character string, and you've got to have it there. If just because it goes up to six, if you don't have the end of the string, it's going to go off and randomly go through memory until it blows up. Strings must be terminated. If you append something to a string, first you have to have enough space in that string. If you append something to a character array, you have to have enough space, and then if you overwrite the end of the string, you got to add another little marker to say now the end of the string has been moved. Terminating a string is a thing that you always got to think about, both when you're scanning through a string and when you're creating a new string.

Like I said, the C string length is only computable by a loop that scans for a zero character. There's a `strlen` function in `string.h` that computes the string length, but it's very different than the `len` function in Python. `len` in Python: `x` is an object and length is an attribute of that object. Whereas in C, there is an array and it has a length and it has a zero position, but to ask how long is it, you've got to actually loop through all the characters looking for the zero marker. You can kind of find a length of a character string—the length of a quote-unquote string in C—but you got to write a `for` loop to do it. You don't have to write a `for` loop because Python just knows the length. Later we'll bring all these things together much later.

One of your assignments, Exercise 1-17, is reversing a string in C without requiring any information—an extra string. You have a string; it's got a certain amount of space, and you've got to swap the characters. You're probably going to have to draw a picture to do that. It is Exercise 1-17, and I'm going to tell you: do not cheat. There are probably a million solutions out there on the internet; ChatGPT will tell you how to do it. Don't be tempted. As you do this, you will get there. I show you a blurred-out version of it; it's not all that much code. Don't shortcut this. Getting the solution to this assignment without actually doing it is the meanest thing you'll ever do to yourself. You have to do the reversal in place. It's a classic interview question. At the interview, you don't get to go to ChatGPT; you got to think about even-length strings, odd-length strings, empty strings, and single-character strings. You're going to have to draw some pictures. Take your time, enjoy this assignment. Seriously, it's not that big, and when you get it done, you can be very, very proud of yourself that you really thought through the low-level storage of what an array of characters with an ending marker is working with. That's why it's such a good interview question.

That's kind of my call-outs from Chapter 1—give you a sense of overall sense of the book, C character arrays, and encouraging you to actually do your homework even though there's a million ways to get it done for you.

Cheers.

Welcome to C Programming for Everybody. My name is Charles Severance, and this is my reading of the 1978 C programming book written by Brian Kernighan and Dennis Ritchie. At times, I add my own interpretation of the material from a historical perspective.

## Chapter 1: A Tutorial Introduction

Let us begin with a quick introduction to C. Our aim is to show the essential elements of the language in real programs, but without getting bogged down in details, formal rules, and exceptions. At this point, we are not trying to be complete or even precise. We want you to get as quickly as possible to the point where you can write useful programs, and to do that we have to concentrate on the basics: variables and constants, arithmetic, control flow, functions, and the rudiments of input and output.

We are quite intentionally leaving out of this chapter features of C which are of vital importance for writing bigger programs. These include pointers, structures, most of C's rich set of operators, several control flow statements, and a myriad of details. This approach has its drawbacks, of course. Most notable is that the complete story on any particular language feature is not found in a single place. The tutorial, by being brief, may also mislead, and because they cannot use the full power of C, the examples are not as concise and elegant as they might be. We have tried to minimize these effects, but be warned.

Another drawback is that later chapters will necessarily repeat some of this chapter. In any case, experienced programmers should be able to extrapolate from the material in this chapter to their own programming needs. Beginners should supplement it by writing small similar programs of their own. Both groups can use it as a framework on which to hang the more detailed descriptions that begin in Chapter 2.

### 1.1 Getting Started

The only way to learn a new programming language is by writing programs in it. The first program to write is the same for all languages: print the words "Hello, World." This is the basic hurdle to leap over—you have to be able to create the program text somewhere, compile it successfully, load it, run it, and find out where your output went. With these mechanical details mastered, everything else is comparatively easy.

In traditional C, the program to print "Hello, World" is:

```c
main()
{
    printf("Hello, World\n");
}
```

The modern minimal version of this program needs a bit more syntax—we add a single line at the beginning:

```c
#include <stdio.h>
```

We have to add that line for the modern program.

Back to the book: Just how to run this program depends on the system that you're using. As a specific example, on the Unix operating system, you must create the source program in a file whose name ends in `.c`, such as `hello.c`, and then you compile it with the command `cc hello.c`. If you haven't botched anything—such as omitting a character or misspelling something—the compilation will proceed silently and make an executable file called `a.out`. Running that by the command `a.out` will produce "Hello, World" as its output. On other systems, the rules will be different; check with a local expert.

On modern systems, we use the GCC compiler with the `-ansi` option to accept the legacy syntax of C, so we use `gcc -ansi hello.c`. To run the resulting `a.out` file, you usually need to prepend the local directory because most shell configurations do not include the current path in the paths to search for applications, so you need to write `./a.out`.

Now for some explanations about the program itself: A C program, whatever its size, consists of one or more functions which specify the actual computing operations that are to be done. C functions are similar to functions and subroutines of a Fortran program or the procedures of PL/I, Pascal, etc. In our example, `main` is such a function. Normally you are at liberty to give functions whatever names you like, but `main` is a special name—your program begins executing at the beginning of `main`. This means every program must have a `main` somewhere. `main` will usually invoke other functions to perform its job, some coming from the same program and others from libraries of previously written functions.

One method of communicating data between functions is by arguments; the parentheses following the function name surround the argument list. Here `main` is a function of no arguments, indicated by `()`. The curly braces enclose the statements that make up the function; they're analogous to the `do-end` of PL/I or the `begin-end` of ALGOL or Pascal, and so on.

A function is invoked by naming it, followed by a parenthesized list of arguments. There is no `call` statement as there is in Fortran or PL/I. The parentheses must be present even if there are no arguments.

In the above text, the authors were making connections to the popular general-purpose programming languages of the time. When the book was written, it was not at all assured that C and C-like languages would ever evolve past writing high-performance applications like operating system kernels and device drivers. By comparing C to these more general-purpose languages, the authors are trying to plant the seed that C could have value as a general-purpose language.

Back to the text: The line that says `printf("Hello, World\n");` is a function call which calls a function named `printf` with the argument "Hello, World". `printf` is a library function which prints the output to the terminal unless some other destination is specified. In this case, it prints the string of characters that make up its argument. Any sequence of any number of characters enclosed in double quotes is called a character string or string constant. For the moment, our only use of the character strings will be as arguments to `printf` and other functions.

The sequence `\n` in the string is C notation for the newline character, which when printed advances the terminal to the left margin on the next line. If you leave out the `\n`—a worthwhile experiment by the way—you will find that your output is not terminated by a line feed. The only way to get a newline character into the `printf` argument is with `\n`. If you try to break it into two lines like:

```c
printf("Hello
World");
```

the C compiler will print out unfriendly diagnostics about missing quotes. `printf` never supplies a newline automatically, so multiple calls can be used to build up an output line in stages. Our first program could have just as well been written as:

```c
printf("Hello");
printf("World");
printf("\n");
```

and it would have produced identical output. Note that `\n` represents only a single character. An escape sequence like `\n` provides a general and extensible mechanism for representing hard-to-get or invisible characters. Among the others that C provides are `\t` for tab, `\b` for backspace, `\"` for double quote, and `\\` for the backslash itself.

### 1.2 Variables and Arithmetic

The next program prints the following table of Fahrenheit temperatures and their Centigrade or Celsius equivalents, using the formula:

C = (5/9)(F - 32)

The table contains Fahrenheit of 0, Celsius of -17.8; Fahrenheit of 20, Celsius of -6.7; Fahrenheit of 40, Celsius of 4.4; and so forth.

Here is the program itself for reference. This program is on page 29 of the textbook:

```c
#include <stdio.h>

/* print Fahrenheit-Celsius table
    for fahr = 0, 20, ..., 300 */
main()
{
    int lower, upper, step;
    float fahr, celsius;

    lower = 0;      /* lower limit of temperature table */
    upper = 300;    /* upper limit */
    step = 20;      /* step size */

    fahr = lower;
    while (fahr <= upper) {
        celsius = (5.0/9.0) * (fahr - 32.0);
        printf("%4.0f %6.1f\n", fahr, celsius);
        fahr = fahr + step;
    }
}
```

The first two lines:

```c
/* print Fahrenheit-Celsius table
    for fahr = 0, 20, ..., 300 */
```

are a comment, which in this case explains briefly what the program does. Any characters between `/*` and `*/` are ignored by the compiler; they may be used to freely make the program easier to understand. Comments may appear anywhere a blank or newline can.

In C, all variables must be declared before use, usually at the beginning of a function before any executable statements. If you forget a declaration, you will get a diagnostic from the compiler. A declaration consists of a type and a list of variables that have that type, as in:

```c
int lower, upper, step;
float fahr, celsius;
```

The type `int` implies that the variables listed are integers; `float` stands for floating point, i.e., numbers which may have a fractional part. The precision of both `int` and `float` depends on the particular machine that you are using. On the PDP-11, for instance, an `int` is a 16-bit signed number, that is one that lies between -32768 and +32767. A `float` number is a 32-bit quantity, which amounts to about seven significant digits with a magnitude of about 10^-38 and 10^+38. Chapter 2 lists the sizes for other machines.

I would note that the 1970s was a time of transition in the amount of memory installed in computers. The C language `int` type was 16 bits in the older but more generally available computers like the PDP-11. C could be used to write programs like the Unix operating system that made efficient use of available memory. In particular, the 1978 version of C did not require that computers support 32-bit integers, but 32,768 is a pretty small number. The size of an integer affected the maximum size of arrays and strings. A lot of early C programs use the `long` type to get at least a 32-bit integer capable of representing numbers up to about 2 billion. In modern computers and databases, we tend to choose between 32-bit and 64-bit integers.

Back to the text: C provides several other basic data types besides `int` and `float`: `char` is a character—a single byte; `short` is a short integer; `long` is a long integer; and `double` is a double-precision floating point. The sizes of these objects are also machine-dependent, and details are in Chapter 2. There are also arrays, structures, and unions of these basic types, pointers to them, and functions that return them, all of which we will meet in due course.

The actual computation in our temperature conversion program begins with the assignments:

```c
lower = 0;
upper = 300;
step = 20;
fahr = lower;
```

all ending with semicolon. These set the variables to their starting values. Individual statements are terminated by semicolons. Each line of the table is computed in the same way, so we use a loop which repeats once per line. This is the purpose of the `while` statement:

```c
while (fahr <= upper) {
    celsius = (5.0/9.0) * (fahr - 32.0);
    printf("%4.0f %6.1f\n", fahr, celsius);
    fahr = fahr + step;
}
```

The condition in the parentheses is tested: if it is true (i.e., `fahr` is less than or equal to `upper`), the body of the loop—all of the statements included between the open curly brace and the closed curly brace—are executed. Then the condition is retested; if true, the body is executed again. When the test becomes false (i.e., `fahr` exceeds `upper`), the loop ends, and execution continues at the statement that follows the loop. There are no further statements in the program, so it terminates.

The body of a `while` loop can be one or more statements enclosed in braces, as in the temperature converter, or a single statement without braces, as in:

```c
while (i < j)
    i = 2 * i;
```

In either case, the statements controlled by the `while` are indented by one tab stop so you can see at a glance what statements are inside the loop. The indentation emphasizes the logical structure of the program. Although C is quite permissive about statement positioning, proper indentation and the use of whitespace are critical in making programs easy for people to read. We recommend writing only one statement per line and usually leaving blanks around operators. The position of the braces is less important; we have chosen one of the several popular styles. Pick a style that suits you and then use it consistently.

I would add that with these words, the authors triggered a great debate about how to best indent code and use curly braces that continues to this day. The indentation style used in this book is often referred to as the K&R style; it tends to put open braces at the end of statements like `if` and `while` to keep code more compact in terms of the number of lines of code. The best advice is not to debate at all; when you modify someone else's code, just imitate the style that they used when they wrote their code.

Back to the text: Most of the work gets done in the body of the loop. The Celsius temperature is computed and assigned to the `celsius` variable by the statement:

```c
celsius = (5.0/9.0) * (fahr - 32.0);
```

The reason for using `5.0/9.0` instead of the simpler looking `5/9` is that in C, as in many other languages, integer division truncates, so that any fractional part is discarded. Thus `5/9` is zero, and of course so would then all the temperatures be zero. A decimal point in a constant indicates that it is floating point, so that `5.0/9.0` is 0.555... repeating, which is what we want. We also wrote `32.0` instead of `32`, even though since `fahr` is a `float`, `32` would automatically be converted to `float` before the subtraction. But as a matter of style, it's wise to write floating-point constants with explicit decimal points even when they have integral values; it emphasizes their floating-point nature for human readers and ensures the compiler will see things the way you do as well.

I would note that for those of you familiar with Python: before Python 3, integer division truncated and returned an integer just like C. In Python 3, one of the major improvements was that the division of two integers performs the division operation in floating point and returns a floating point result. C and Python 2 made the choice because of efficiency: integer division with truncation, especially for 16-bit numbers, was quite fast in the 1970s computers compared to floating point division that kept the fractional part intact. Early PDP-11 computers did integer division in hardware while all floating point was done with loops and functions, so it was far slower. If you wanted to write fast code in the 1970s, you avoided floating point numbers except for special situations. Modern computers usually do 64-bit floating point operations almost at the same speed as integer division, so we don't need to allow programmers to avoid using floating point computations in their code. The detailed rules for when integers are converted to floating point are in Chapter 2; for now, notice that the assignment `fahr = lower;` and the test `while (fahr <= upper)` both work as expected—the `int` is converted to a `float` before the operation is done.

This example also shows a bit more of how `printf` works. `printf` is actually a general-purpose format conversion function, which we will describe completely in Chapter 7. Its first argument is a string of characters to be printed, with each percent sign indicating where one of the other (second, third, etc.) arguments is to be substituted and what form it is to be printed in. For instance, in the statement:

```c
printf("%4.0f %6.1f\n", fahr, celsius);
```

the conversion specification `%4.0f` says that a floating point number is to be printed in a space at least four characters wide with no digits after the decimal point. `%6.1f` describes another number to occupy at least six spaces, with one digit after the decimal point—analogous to the `F6.1` of Fortran or the `F(6,1)` of PL/I. Parts of a specification may be omitted; `%6f` says that the number is to be at least six characters wide; `%.2f` requests two places after the decimal point but the width is not constrained; and merely `%f` says to print the number itself as floating point.

`printf` also recognizes `%d` for decimal integers, `%o` for octal, `%x` for hexadecimal, `%c` for characters, `%s` for a character string, and `%%` for the percent itself. Each percent construction in the first argument of `printf` is paired with its corresponding second, third, etc. argument; they must line up properly by number and type, or else you'll get meaningless answers.

By the way, `printf` is not part of the C language; there is no input or output defined in C itself. There is nothing magic about `printf`; it's just a useful function which is part of the standard library of routines that are normally accessible to C programs. In order to concentrate on C itself, we won't talk much about I/O until Chapter 7. In particular, we will defer formatted input until then; if you have to input numbers, read the discussion of the function `scanf` in Chapter 7, Section 7.4. `scanf` is much like `printf` except that it reads input instead of writing output.

The balance between building a feature into the language itself and providing it as a function in a library is something that computer language designers struggle with. Many years later, for example, in Python 2, `print` was a language element; in Python 3, one of the non-upward-compatible and somewhat unpopular changes was changing `print` to be a function. Many programmers feel that a `print` statement is a more elegant way to express printing, but from a compiler and language design perspective, a function call with a variable number of parameters is seen as technically more elegant and flexible. With Kernighan and Ritchie focused on keeping everything small and portable, they opted to keep all input/output functionality in libraries. The syntax is a little more complex, but given how computing has changed in the past 30 years, it is the right choice.

### 1.3 The `for` Statement

As you might expect, there are plenty of different ways to write a program. Let's try a variation on the temperature converter. This sample code is on page 11 of the textbook:

```c
#include <stdio.h>

main()
{
    int fahr;
    for (fahr = 0; fahr <= 300; fahr = fahr + 20)
        printf("%4d %6.1f\n", fahr, (5.0/9.0)*(fahr - 32));
}
```

This code produces the same answers as the one before, but it certainly looks different. One major change is the elimination of most of the variables; only `fahr` remains as an `int` to show the `%d` conversion in `printf`. The lower and upper limits and the step size appear only as constants in the `for` statement itself. The expression that computes the Celsius temperature now appears as the third argument of `printf` instead of in a separate assignment statement. This last change is an instance of a quite general rule in C: in any context where it is permissible to use the value of a variable of some type, you can use an expression of that type. Since the third argument of `printf` has to be a floating point value to match the `%6.1f`, any floating point expression can occur there.

The `for` itself is a loop, a generalization of `while`. If you compare it to the earlier `while`, its operation should be clear. It contains three parts separated by semicolons. The first part, `fahr = 0`, is done once before the loop proper is entered. The second part is the test or condition that controls the loop: `fahr <= 300`. This condition is evaluated; if it is true, the body of the loop (in this case a single `printf`) is executed. Then the reinitialization step `fahr = fahr + 20` is done, and the condition is re-evaluated. The loop terminates when the condition becomes false. As with the `while`, the body of the loop can be a single statement or a group of statements enclosed in braces. The initialization and reinitialization parts can be any single expression.

The choice between `while` and `for` is arbitrary and should be based on what seems clearer. The `for` is usually appropriate for loops in which the initialization and reinitialization are single statements and logically related, since it is more compact than `while` and keeps the loop control statements together in one place.

I would note that the syntax of the `for` and `while` loop is a feature of C and derived C-like languages. In modern languages, we tend to have two kinds of loop structures: determinate and indeterminate. The `for` and the `while` loop structures in C are both indeterminate because you must read them closely to make sure they are properly constructed and, for example, are not unintentionally infinite loops. An example of a determinate loop is the `foreach` loop in PHP or the `for` loop in Python; the semantics of both of these loops is to iterate all the elements in a collection, but since collections are never infinite, you can be assured that these determinate loops will not run forever.

### 1.4 Symbolic Constants

A final observation before we leave temperature conversion: it's a bad practice to bury "magic numbers" or magic constants like 300 or 20 in a program. They convey little information to someone who might read the program later, and they're hard to change in a systematic way. Fortunately, C provides a way to avoid such magic numbers with the `#define` construction. At the beginning of a program, we can define a symbolic name or symbolic constant to be a particular string of characters. Thereafter, the compiler will replace all unquoted occurrences of the name by the corresponding string. The replacement for the name can actually be any text at all; it's not related to numbers.

So this is sample code on page 13 of the text:

```c
#include <stdio.h>

#define LOWER 0
#define UPPER 300
#define STEP 20

main()
{
    int fahr;

    for (fahr = LOWER; fahr <= UPPER; fahr = fahr + STEP)
        printf("%4d %6.1f\n", fahr, (5.0/9.0)*(fahr - 32));
}
```

For these `#define` statements, I would note that they have to start in the first column. The quantities `LOWER`, `UPPER`, and `STEP` are constants, so they do not appear in declarations. Symbolic names are commonly written in uppercase so they can be readily distinguished from lowercase variable names. Notice that there is no semicolon at the end of a `#define` statement, since the whole line after the defined name is substituted—there would be too many semicolons in the `for` statement.

### 1.5 A Collection of Useful Programs

We are now going to consider a family of related programs for doing simple operations on character data. You will find that many programs are just expanded versions of the prototypes we discussed here.

**Character Input and Output**: The standard library provides functions for reading and writing a character at a time. `getchar()` fetches the next input character each time it is called and returns the character as its value. That is, after:

```c
c = getchar();
```

the variable `c` contains the next character of input. These characters normally come from the terminal or keyboard, but that need not concern us until Chapter 7. The function `putchar(c)` is the complement of `getchar`; `putchar(c)` prints the content of the variable `c` on some output medium, again usually the terminal or screen. Calls to `putchar` and `printf` may be interleaved; the output will appear in the order in which the calls are made. As with `printf`, there is nothing special about `getchar` and `putchar`; they are not part of the C language, but they are universally available.

Once again, I would note that the authors are making the case that the syntax of the language should not include syntax for input/output operations, but instead call library functions. Keeping the compiler small and easy to port to new systems was important to the creators of C. Even if something like `putchar` were part of the language syntax, it would be translated at runtime to call a function. Programming languages from the 1960s tended to have a small set of use cases—read some input, run some calculation, and then write some output—so it seemed like a few language elements would be sufficient to describe all programs. But as programs started to make network connections, draw buttons on a screen, or respond to API calls over the network, it would have been difficult to keep expanding the core language syntax for each new use case. But it was extremely natural to add new libraries to languages like C with functions to call to accomplish these new use cases.

**File Copying**: Given `getchar` and `putchar`, you can write a surprising amount of useful code without knowing anything more about input/output. The simplest example is a program which copies its input to its output one character at a time. In outline, here's what we do:

get a character
while the character is not the end-of-file signal
    put the character we just read
    get a new character

Converting this into C gives us the sample code on page 14 of the textbook:

```c
#include <stdio.h>

main()
{
    int c;

    c = getchar();
    while (c != EOF) {
        putchar(c);
        c = getchar();
    }
}
```

The relational operator `!=` means "not equal to." The main problem is detecting the end of the input. By convention, `getchar` returns a value which is not a valid character when it encounters the end of input. In this way, programs can detect when they did not get a character and they've actually simply run out of input. The only complication, which is a serious nuisance, is that there are two conventions in common use about what that end-of-file value really is. We have deferred this issue by using the symbolic name `EOF` for the value, whatever it might be. In practice, `EOF` will be either -1 or 0, so the program must be proceeded by the appropriate `#define EOF -1` or `#define EOF 0` to work properly. By using the symbolic constant `EOF` to represent the value that `getchar` returns when the end of file occurs, we are assured that only one thing in the program depends on the specific numeric value of `EOF`.

I would note most of that is incorrect. Modern C compilers actually define `EOF` in the `stdio.h` include file, so you never define `EOF` in your code. In modern C, the value of `EOF` is -1; you should just include `stdio.h` and use the predefined `EOF` constant to check for end-of-file. The nuisance of different values for `EOF` was resolved shortly after 1978.

Continuing with the text: We also declare `c` to be an `int`, not a `char`, so that it can hold the value which `getchar` returns. As we'll see in Chapter 2, the value is actually an `int` because it must be capable of representing end-of-file in addition to all possible characters.

So the program for copying could actually be written more concisely by experienced C programmers. In C, any assignment such as `c = getchar()` can be used in an expression; its value is simply the residual value being assigned to the left-hand side. If the assignment of a character to the variable `c` is put inside the test part of a `while` statement, the file copy program can be written as shown in the example code on page 15 of the textbook:

```c
#include <stdio.h>

main()
{
    int c;

    while ((c = getchar()) != EOF)
        putchar(c);
}
```

The program gets a character, assigns it to `c`, and then tests whether the character was the end-of-file signal. If it was not, the body of the `while` is executed, printing the character. The `while` then repeats. When the input is finally reached, the `while` terminates, and so does `main`. This version centralizes the input—there's now only one call to `getchar`—and shrinks the program. Nesting an assignment in a test is one of the places where C permits a valuable conciseness. It is possible to get carried away and create impenetrable code, though that is a tendency we will try to curtail.

It's important to recognize that the parentheses around the assignment within the conditional are really necessary. The precedence of `!=` (not equals) is higher than that of `=` (the assignment operator), which means that in the absence of parentheses, the relational test `!=` would be done before the assignment `=`. So the statement:

```c
c = getchar() != EOF
```

is equivalent to:

```c
c = (getchar() != EOF)
```

This has the undesired effect of setting `c` to 0 or 1 depending on whether or not the call of `getchar` encountered the end-of-file. More on this in Chapter 2.

**Counting Characters**: The next program counts characters; it is a small elaboration of the copy program. This sample code is on page 16 of the textbook:

```c
#include <stdio.h>

main()
{
    long nc;

    nc = 0;
    while (getchar() != EOF)
        ++nc;
    printf("%ld\n", nc);
}
```

The statement `++nc;` shows a new operator `++`, which means increment by one. You could write `nc = nc + 1`, but `++nc` is more concise and often more efficient. There is a corresponding operator `--` to decrement by one. The operators `++` and `--` can either be prefix operators (`++nc`) or postfix (`nc++`). These two forms have different values in expressions, as will be shown in Chapter 2, but `++nc` and `nc++` both increment `nc`. For the moment, we'll stick to the prefix form.

The character counting program accumulates its count in a `long` variable instead of an `int`. On a PDP-11, the maximum value of an `int` is 32,767, and it would take relatively little input to overflow that counter if it were declared as an `int`. In Honeywell and IBM C, `long` and `int` are synonymous and much larger. The conversion specification `%ld` signals to `printf` that the corresponding argument is a long integer.

We again see another reference to the fact that the number of bits of the `int` type is in transition in 1978. The older PDP-11 used a 16-bit integer to save limited memory on a small, almost obsolete computer, while later computers from IBM and Honeywell had already switched their `int` type to be 32 bits. This allowed code originally written for the PDP-11, like Unix or even the C compiler, to be recompiled on the IBM or Honeywell with very few changes to cope with bigger numbers.

You can use a `double`, which is a double-length `float`. We will also use a `for` statement instead of a `while` to illustrate an alternate way to write a `while` loop. This code is the second sample code on page 16 of the textbook:

```c
#include <stdio.h>

main()
{
    double nc;

    for (nc = 0; getchar() != EOF; ++nc)
        ;
    printf("%.0f\n", nc);
}
```

`printf` uses `%f` for both `float` and `double`; `%.0f` suppresses printing of the non-existent fraction part. The body of the `for` loop here is empty because all the work is done in the test and reinitialization parts of the `for` loop. But the grammatical rules of C require that a `for` statement have a body; the isolated semicolon, technically a null statement, is there to satisfy that syntax requirement. We put it on a separate line to make it more visible.

Before we leave the character counting program, observe that if the input contains no characters, the `while` or `for` test fails on the very first call to `getchar`, so that the loop produces zero—the right answer. This is an important observation. One of the nice things about `while` and `for` is they are tested at the top of the loop before proceeding with the body; if there is nothing to do, nothing is done, even if that means never going through the loop body. Programs should act intelligently with handed input like no characters; the `while` and the `for` statements help ensure that they do reasonable things with boundary conditions.

**Line Counting**: The next program counts lines in its input. Lines are assumed to be terminated by the newline character `\n` that has been carefully appended to every line written out. This is sample code on page 17 of the textbook:

```c
#include <stdio.h>

main()
{
    int c, nl;

    nl = 0;
    while ((c = getchar()) != EOF)
        if (c == '\n')
            ++nl;
    printf("%d\n", nl);
}
```

The body of the `while` loop now consists of an `if`, which in turn controls the increment `++nl`. The `if` statement tests its parenthesized condition and, if true, does the statement or group of statements inside braces that follow. We have again indented to show what is controlled by what.

The double equal sign `==` is the C notation for "is equal to" (like Fortran's `.EQ.`). This symbol is used to distinguish the equality test (a question being asked) from the single equal sign used for assignment. Since assignment is about twice as frequently used as equality testing in typical C programs, it's appropriate that the operator be half as long.

A single character can be written between single quotes to produce a value equal to the numerical value of the character in the machine's character set; this is called a character constant. So, for example, `'A'` is a character constant; in the ASCII character set, its value is 65—the internal representation of the character 'A'. Of course, `'A'` is to be preferred over 65; its meaning is obvious and it is independent of a particular character set. These escape sequences that are used in character strings are also legal in character constants. So in tests and arithmetic expressions, `'\n'` stands for the value of a newline character.

You should note carefully that `'\n'` is a single character and in expressions is equivalent to a single integer. On the other hand, `"\n"` is a character string which happens to contain only one character. The topics of strings versus characters is discussed further in Chapter 2.

The numeric values that are shown for characters are using the ASCII character set. The character sets in the 1970s were quite intricate; most were eight bits long to conserve computer memory and only supported a hundred or so Latin-like characters. This is why early programming languages use special characters like asterisk and curly brace in their syntax very carefully—they needed to choose characters that were commonly available on computer keyboards from different manufacturers. Modern programming languages like Python 3 and Ruby store internal string values using the Unicode character set, so they are all able to represent all the characters in all languages around the world. Modern languages tend to represent 8-bit values in the range from 0 to 255 using a `byte` or similar type. Python 2 strings were stored as 8-bit bytes, and Python 3 strings are stored as 32-bit Unicode characters. Moving to Unicode was a major effort in the Python 2 to Python 3 transition.

**Word Counting**: The fourth in our series of useful programs counts lines, words, and characters, with a loose definition that a word is any sequence of characters that does not contain a blank, a tab, or a newline. This is a very bare-bones version of the Unix utility `wc`. This example is on page 19 in the textbook:

```c
#include <stdio.h>

#define YES 1
#define NO 0

main()
{
    int c, nl, nw, nc, inword;

    inword = NO;
    nl = nw = nc = 0;
    while ((c = getchar()) != EOF) {
        ++nc;
        if (c == '\n')
            ++nl;
        if (c == ' ' || c == '\n' || c == '\t')
            inword = NO;
        else if (inword == NO) {
            inword = YES;
            ++nw;
        }
    }
    printf("%d %d %d\n", nl, nw, nc);
}
```

Every time the program encounters the first character of a word, it counts it. The variable `inword` records whether the program is currently in a word or not. Initially, it is not in a word, which is assigned the value `NO`. We prefer the symbolic constants `YES` and `NO` to the literal values 1 and 0 because they make the program more readable. Of course, in a program as tiny as this it makes little difference, but in larger programs the increase of clarity is well worth the modest extra effort to write it this way. You will also find that it's easier to make changes to programs where numbers appear only as symbolic constants.

The line:

```c
nl = nw = nc = 0;
```

sets all three variables to zero. This is not a special case but a consequence of the fact that an assignment has a value and assignments associate right to left. It's really as if we had written:

```c
nc = (nl = (nw = 0));
```

The operator `||` means "or," so the line:

```c
if (c == ' ' || c == '\n' || c == '\t')
```

says "if `c` is a blank or `c` is a newline or `c` is a tab." The escape sequence `\t` is a visible representation of the tab character. There's a corresponding operator `&&` for `and`. Expressions connected by `&&` or `||` are evaluated left to right, and it is guaranteed that the evaluation will stop as soon as the truth or falsehood of the overall expression is known. Thus if `c` contains a blank, there is no need to test whether it contains a newline or tab, so these tests are not made. This isn't particularly important here, but is very significant in more complicated situations, as we will soon see.

I would note that the `||` and `&&` are the norm for Boolean operators in C-like languages. When a new language was being designed, it was really easy to just adopt the C convention for logical operators because while they may seem cryptic, millions of software developers were already familiar with the operators. In this way, the relationship between C and C-like languages is like the relationship between Latin and Romance languages, including English.

Back to the text: The example also shows the C `else` statement, which specifies an alternative action to be done if the condition part of an `if` statement is false. The general form is:

```c
if (expression)
    statement1
else
    statement2
```

One and only one of the two statements associated with an `if-else` is done: if the expression is true, statement1 is executed; if not, statement2 is executed. Each statement can in fact be quite complicated. In the word count problem, the one after the `else` is an `if` that controls two statements in braces.

### 1.6 Arrays

Understanding the capabilities and limitations of C arrays is one of the most important topics in our historical look at the C programming language. Most importantly, the number of elements in an array declaration must be a constant at compile time, and the size of an array cannot be adjusted using an array declaration while the program is running. This inability to automatically resize C arrays as data is added leads to a class of security laws that are generally referred to as buffer overflow, where a program reads more data than can fit into an array and is tricked into overwriting other data or code in compromising an application. Later in this book, we will create dynamic array-like structures in C using pointers and the standard library `calloc` function.

Python has support for non-dynamic arrays—buffers—but Python buffers are generally not used except for programmers writing library code that talks to low-level code written in a language other than Python or talking to operating system things like Linux. More commonly, Python list and dictionary structures can change their sizes automatically as elements are added and deleted at runtime. Java has support for non-dynamic arrays like C which are given a length at the moment they are created, and the array length cannot be increased nor decreased without making a new array and copying all the elements from the first to the second array. Java does provide `List` and `Map` structures that automatically adjust their length as data is added or removed. Java has a class called `ArrayList` which can be dynamically extended but provides array-like linear access—it is a list internally but it can be used like an array externally. The underlying technique that is used to implement language structures like Python's list is dynamic memory allocation in a linked list structure. Linked lists are one of the most important data structures in all of computer science. We will cover dynamic allocation in implementing data structures in C in Chapter 6. For now, we will merely examine the syntax of C arrays, but keep in mind that allocating an array in C is very different than creating a list in Python.

Back to the text: Let us write a program to count the number of occurrences of each digit, of whitespace characters (blank, tab, and newline), and of all other characters. This is an artificial problem to solve, but it permits us to illustrate several aspects of C in one program. There are 12 categories of input, so it is convenient to use an array to hold the number of occurrences of each digit rather than 10 individual variables (actually 12 individual variables). Here is one version of the program on page 21 in the textbook. I would note that as these programs get larger and larger, it is harder and harder for you to just listen to me read them, and you have to go look at them in the textbook. So I recommend that you go check out the textbook on page 20 and find this actual code:

```c
#include <stdio.h>

main()
{
    int c, i, nwhite, nother;
    int ndigit[10];

    nwhite = nother = 0;
    for (i = 0; i < 10; ++i)
        ndigit[i] = 0;

    while ((c = getchar()) != EOF) {
        if (c >= '0' && c <= '9')
            ++ndigit[c-'0'];
        else if (c == ' ' || c == '\n' || c == '\t')
            ++nwhite;
        else
            ++nother;
    }

    printf("digits =");
    for (i = 0; i < 10; ++i)
        printf(" %d", ndigit[i]);
    printf(", whitespace = %d, other = %d\n", nwhite, nother);
}
```

Let's go through the code. The declaration:

```c
int ndigit[10];
```

declares `ndigit` to be an array of 10 integers. Array subscripts always start at zero in C rather than one as in Fortran or PL/I, so the elements are `ndigit[0]`, `ndigit[1]`, ..., `ndigit[9]`. This is reflected in the `for` loops which initialize and print the array. A subscript can be any integer expression, which of course includes integer variables like `i` and integer constants. This particular program relies heavily on the properties of character representation of the digits. For example, the test:

```c
if (c >= '0' && c <= '9')
```

determines whether it's a digit—that is, if the numeric value of the digit `c` minus `'0'` falls between 0 and 9. This only works if `'0'`, `'1'`, etc. are positive and in increasing order and there's nothing but digits between 0 and 9. Fortunately, this is true for all conventional character sets. By definition, arithmetic involving `char`s and `int`s converts everything to `int` before proceeding, so `char` variables and constants are essentially identical to `int`s in arithmetic contexts. This is quite natural and convenient. For example, `c - '0'` is an integer expression that gives us a value between 0 and 9 corresponding to the character `'0'` through `'9'` stored in `c`, and is thus a valid subscript for the 10-element array `ndigit`.

The decision as to whether the character is a digit, whitespace, or something else is made by the sequence:

```c
if (c >= '0' && c <= '9')
    ++ndigit[c-'0'];
else if (c == ' ' || c == '\n' || c == '\t')
    ++nwhite;
else
    ++nother;
```

The pattern:

```c
if (condition1)
    statement1;
else if (condition2)
    statement2;
...
else
    statementn;
```

occurs frequently in programs as a way to express a multi-way decision. The code is simply read from the top until some condition is satisfied; at that point, the corresponding statement part is executed and the entire construction is finished. Of course, statement can be several statements enclosed in braces. If none of the conditions are satisfied, the statement after the final `else` is executed if present. If the final `else` and statement are omitted, as in the word count program, no action takes place. There can be an arbitrary number of `else if (condition) statement` groups between the initial `if` and the final `else`. As a matter of style, it is advisable to format this construction as we have shown, with proper indentation, so that long decisions do not march off the right side of the page. The `switch` statement, to be discussed in Chapter 3, provides another way to write multi-way branching that is particularly suitable when the condition being tested is simply whether some integer or character expression matches one of a set of constants. For contrast, we will present a `switch` version of this program in Chapter 3.

### 1.7 Functions

In C, a function is equivalent to a subroutine or function in Fortran or a procedure in PL/I, Pascal, etc. A function provides a convenient way to encapsulate some computation in a black box, which can then be used without worrying about its internals. Functions are really the only way to cope with the potential complexity of large programs. With properly designed functions, it is possible to ignore how a job gets done; knowing what is done is sufficient. C is designed to make the use of functions easy, convenient, and efficient. You will often see a function only a few lines long called only once, just because it clarifies some piece of code.

So far we have used functions like `printf`, `getchar`, and `putchar` that have been provided for us. Now it's time to write a few of our own. Since C has no exponentiation operator like the `**` of Fortran or PL/I, let us illustrate the mechanics of function definition by writing a function `power(m,n)` to raise an integer to a positive power `n`—that is, the value of `power(2,5)` is 32. This function certainly doesn't do the whole job of exponentiation since it only handles positive powers of small integers, but it is best to confuse only one issue at a time.

Here is the function `power` and a main program to exercise it, so you can see the whole structure at once. This sample code is on page 23 of the textbook:

```c
#include <stdio.h>

main()
{
    int i;

    for (i = 0; i < 10; ++i)
        printf("%d %d %d\n", i, power(2,i), power(-3,i));
}

power(x, n)
int x, n;
{
    int i, p;

    p = 1;
    for (i = 1; i <= n; ++i)
        p = p * x;
    return(p);
}
```

Each function has the same form: function name (argument list, if any) followed by argument declarations (if any), followed by the body of the function which includes declarations and statements. The functions can appear in either order and in one source file or two. If of course the source file appears in two files, you will have to say more to compile and load it, but that's an operating system matter, not a language attribute. For the moment, we'll just assume that both functions are in the same file, so whatever you learned about C programs running them will not change.

The function `power` is called twice in the line:

```c
printf("%d %d %d\n", i, power(2,i), power(-3,i));
```

Each call passes two arguments to the `power` function, which each time returns an integer to be formatted and printed. In the expression `power(2,i)` is just an integer, as `2` and `i` are. Not all functions produce an integer value, and we'll take this up in more detail in Chapter 4.

In `power`, the arguments have to be declared appropriately so their types are known before the beginning of the body of the function. This is done by the line:

```c
int x, n;
```

that follows the function name. The argument declarations go between the argument list and the opening left brace; each declaration is terminated by a semicolon. The names used for `power` and for its arguments are purely local to `power` and not accessible to any other functions. Other routines can use the same names for their variables without conflict. This is all so true of the variables `i` and `p` within the function; the `i` in `power` is unrelated to the `i` in `main`.

The value that `power` computes is returned to `main` by the `return` statement, which is just as in PL/I. Any expression must occur within the parentheses. A function need not return a value; a `return` statement with no expression causes control, but no useful value, to be returned to the caller, as does falling off the end of a function by reaching the terminating right curly brace.

### 1.8 Arguments: Call by Value

One aspect of C functions which may be unfamiliar to programmers who are used to other languages, particularly Fortran and PL/I, is that in C all function arguments are passed "by value." This means that the called function is given the values of its arguments in temporary variables (actually on a stack) rather than their addresses. This leads to some different properties than are seen with call-by-reference languages like Fortran and PL/I, in which the called routine is handed the address of the argument, not its value.

It may seem strange that the authors are calling so much attention to the fact that function arguments are passed call by value in the very first chapter. Most modern programming languages like Python, PHP, or Java pass single value arguments by value by default, and to pass in an argument by reference you need to do something special like adding the Ampersand in the function declaration. In PHP, passing by reference was the norm before C, and passing by value was the norm after C. Since modern languages were deeply influenced by and often written in C, passing by value is the norm for modern languages. It's nice because it isolates the data in the calling code from the called code, so the called code can't easily mess with its arguments either intentionally or by mistake and create an unexpected side effect and possibly a bug or security flaw in the calling code.

It was a bit of work to make pass by value work in C. C implements a call stack where a bit of memory is automatically allocated at each function call and C makes a copy of the values in the calling code to pass them into the called code in a way that the calling code can see the values and change their local copies without affecting the values in the calling code. The same call stack that made it possible for C function arguments to be passed by value also made it possible for a function to call itself recursively. Fortran functions could not be called recursively until the 1990 version of Fortran. If you know your Python, you know that simple variables like integers and strings are passed by value while structured data like dictionaries and lists are passed by reference—i.e., the called function can modify its arguments. We will later see this in C as well. Talking about call stacks, recursive functions, and the fact that arrays and structures are called by reference is jumping ahead somewhat, so for now let's just remember the authors' point that normal variable values like integers and floats are passed by value in C.

Back to the text: The main distinction is that in C the called function cannot alter a variable in the calling function; it can only alter its private temporary copy. Call by value is an asset, however, not a liability. It usually leads to more compact programs with fewer extraneous variables because arguments can be treated as conveniently initialized local variables in the called routine. For example, here is a version of `power` which makes use of this fact. This code is on page 24 of the text:

```c
power(x, n)
int x, n;
{
    int p;

    for (p = 1; n > 0; --n)
        p = p * x;
    return(p);
}
```

The argument `n` is used as a temporary variable and is counted down until it becomes zero; there is no longer a need for the variable `i` as in the previous example. Whatever is done to `n` inside the `power` function has no effect on the argument that `power` was originally called with. When necessary, it is possible to arrange for a function to modify a variable in the calling routine. The caller must provide the address of the variable to be set (technically a pointer to the variable), and the called function must declare the argument to be a pointer and reference the actual variable indirectly through it. We will cover this in detail in Chapter 5.

When the name of an array is used as an argument, the value passed to the function is actually the location or address of the beginning of the array. There is no copying of the elements in the array. By subscripting this value, the function can access and alter any element of the array in the calling code. This is the topic of the next section.

Now I would recommend that you're careful looking at the code samples in the rest of this chapter. Recall that in C, array sizes do not grow and shrink dynamically at all after they're allocated. The authors statically allocate character arrays capable of handling up to 1,000 characters long. Their code works but it is somewhat brittle, so look at the next two sections as examples of syntax with many important concepts about character strings stored as arrays and calling patterns when passing arrays to functions as parameters, but not exactly the best practice when handling dynamically sized data.

Back to the text: Probably the most common type of array in C is an array of characters. To illustrate the use of character arrays and functions to manipulate them, let's write a program that reads a set of lines and prints the longest. The basic outline is simple enough:

while there's another line
    if it's longer than the previous longest
        save it and its length
at the very end
    print the longest line

The outline makes it clear that the program divides naturally into pieces: one piece gets a new line, another checks it, another saves it, and then the rest controls the process. Since things divide so nicely, it would be well to write them that way too. Accordingly, let's write first a separate function called `getline` to fetch the next line of input. This is a generalization of `getchar`. To make the function useful in other contexts, we'll try to make it as flexible as possible. At the minimum, `getline` has to return a signal about possible end-of-file. A more generally useful design would be to return the length of the line, or zero if the end-of-file is encountered. Zero is never a valid line length, since every line has at least one character—even a line containing only a newline has length one.

I would note that here in Chapter 1, we have changed the book's original use of the function named `getline` to `get_line` in the code examples because it conflicts with the `stdio.h` that defines `getline` as a library function. In this chapter, the authors are providing examples around function naming and linking. In later chapters, code samples will simply use the built-in `getline` without an underscore to read an input.

When we find a line that is longer than the previous longest, it must be saved somewhere. This suggests a second function, `copy`, to copy the new line to a safe place. Finally, we need a `main` program to control `getline` and `copy`. Here is the result. The sample code for this is on page 26 and it's a bit long, so you might want to take a look at the sample code in a browser:

```c
#include <stdio.h>
#define MAXLINE 1000

main()
{
    int len;                /* current line length */
    int max;                /* maximum length seen so far */
    char line[MAXLINE];     /* current input line */
    char save[MAXLINE];     /* longest line saved */

    max = 0;
    while ((len = get_line(line, MAXLINE)) > 0)
        if (len > max) {
            max = len;
            copy(line, save);
        }
    if (max > 0) /* there was a line */
        printf("%s", save);
}

/* get_line: read a line into s, return length */
get_line(s, lim)
char s[];
int lim;
{
    int c, i;

    for (i=0; i<lim-1 && (c=getchar())!=EOF && c!='\n'; ++i)
        s[i] = c;
    if (c == '\n') {
        s[i] = c;
        ++i;
    }
    s[i] = '\0';
    return(i);
}

/* copy: copy 'from' into 'to'; assume to is big enough */
copy(from, to)
char from[], to[];
{
    int i;

    i = 0;
    while ((to[i] = from[i]) != '\0')
        ++i;
}
```

`main` and `getline` communicate both through a pair of arguments and a returned value. In `getline`, the arguments are declared by the lines:

```c
char s[];
int lim;
```

which specify that the first argument is an array of unknown length and the second is an integer—the length of the array `s`. The size of `s` is not specified in `getline` since it's determined in `main`. `getline` uses `return` to send a value back to the caller, just as the function `power` did. Some functions return a useful value; others, like `copy`, are only used for their effect and return no value.

`getline` puts the character `'\0'`—the null character, whose integer value is zero—at the end of the array it's creating to mark the end of the string of characters. This convention is also used by the C compiler when a string constant like `"hello\n"` is written in a C program: the compiler creates an array of characters containing the characters of the string and adds a `'\0'` at the end to terminate it, so that functions such as `printf` can detect the end. That would lead to an array that has `h e l l o \n \0`. It's a five-character array with a newline (which is a sixth character) and then `\0` (which is an actual character). Again, we don't know the arrays' length, and so you use the `\0` as the indicator of the end of a string. The `%s` format specification in `printf` expects a string represented in exactly this form.

If you examine `copy`, you will discover that it too relies on the fact that its input argument `from` is terminated by `\0`, and it copies this character `\0` into the output argument `to`. All of this implies that `\0` is not part of normal text; it's merely a marker.

It is worth mentioning in passing that even a program as small as this one presents some sticky design problems. For example, what should `main` do if it encounters a line which is bigger than its limit? `getline` works properly in that it stops collecting when the array is full, even if no newline has been seen. By testing the length and the last character returned, `main` can determine whether the line was too long and then cope with it as it wishes. In the interest of brevity, we have ignored this issue. There's also no way for a user of `getline` to know in advance how long an input line might be, so `getline` checks for overflow. On the other hand, a user of `copy` already knows (or should be able to find out) how big the strings are, so we have chosen not to add error checking to it.

### 1.10 Scope: External Variables

The variables in `main`—`line`, `save`, etc.—are private or local to `main` because they're declared within `main`. No other function can have direct access to them. The same is true of the variables in the other functions; for example, the variable `i` in `getline` is unrelated to the `i` in `copy`. Each local variable in a routine comes into existence only when a function is called and disappears when the function is exited. It is for this reason that such variables are usually known as automatic variables. Following terminology in other languages, we'll use the term "automatic" henceforth to refer to these dynamic local variables. Chapter 4 discusses the `static` storage class, in which local variables do retain their values between function invocations.

Because automatic variables come and go with function invocation, they do not retain their values from one call to the next and must be explicitly set upon each entry. If they are not set, they will contain garbage. As an alternative to automatic variables, it is possible to define variables which are external to all functions—that is, global variables which can be accessed by name by any function that cares to. This is rather like Fortran `COMMON` or PL/I `EXTERNAL`. Because external variables are globally accessible, they can be used instead of arguments to communicate data between functions. Furthermore, because external variables remain in existence permanently rather than appearing and disappearing as functions are called and exited, they retain their values even after the functions that set them are done.

An external variable has to be defined outside of any function; this allocates actual storage for it. The function also must be declared on each function that wants to access it. This may be done either by an explicit `extern` declaration or implicitly by context. To make the discussion concrete, let's rewrite the longest-line program with `line`, `save`, and `max` as external variables. This requires changing the calls, declarations, and bodies of all three functions. This sample code is on page 29 of the textbook, and it's pretty long:

```c
#include <stdio.h>
#define MAXLINE 1000

char line[MAXLINE];
char save[MAXLINE];
int max;

main()
{
    int len;
    extern int max;
    extern char save[];

    max = 0;
    while ((len = get_line()) > 0)
        if (len > max) {
            max = len;
            copy();
        }
    if (max > 0)
        printf("%s", save);
}

get_line()
{
    int c, i;
    extern char line[];

    for (i = 0; i < MAXLINE - 1
            && (c = getchar()) != EOF && c != '\n'; ++i)
        line[i] = c;
    if (c == '\n') {
        line[i] = c;
        ++i;
    }
    line[i] = '\0';
    return(i);
}

copy()
{
    int i;
    extern char line[], save[];

    i = 0;
    while ((save[i] = line[i]) != '\0')
        ++i;
}
```

The external variables in `main`, `getline`, and `copy` are defined by the very first lines in the example above, outside of `main`, which state their type and cause storage to be allocated for them. Syntactically, external definitions are just like the declarations we used previously, but because they occur outside of any function (including outside `main`), the variables are external. Before a function can use or access an external variable, the name of the variable must be made known to the function. One way to do this is to write an `extern` declaration in the function; the declaration is the same as before except for the added keyword `extern`. In certain circumstances, the external declaration can be omitted. If the external definition of the variable occurs in the same source file before it's used in a particular function, then there's no need for an `extern` declaration in the function. The `extern` declarations in `main`, `getline`, and `copy` are thus redundant. In fact, common practice is to place all definitions of all external variables at the beginning of the source file and then omit all `extern` declarations.

If the program is in several source files and a variable is defined in say file1 and used in file2, then an `extern` declaration is needed in file2 to connect the two occurrences of the variables. This topic is discussed at length in Chapter 4. You should note that we are using the words "declaration" and "definition" very carefully. When we refer to external variables in this section, "definition" refers to the place where the variable is actually created or assigned storage; "declaration" refers to places where the nature of the variable is stated but no storage is allocated.

By the way, there is a tendency to make everything in sight an external variable because it appears to simplify things—argument lists are short and variables are always there when you want them. But external variables are always there also when you don't want them. The style of coding is fraught with peril, since it leads to programs whose data connections are not at all obvious. Variables can be changed in unexpected and even inadvertent ways, and the program is hard to modify when it becomes necessary. The second version of the longest-line program is inferior to the first, partly because of these reasons and partly because it destroys the generality of two quite useful functions by hardwiring them into the names of the variables they will manipulate.

### 1.11 Summary

At this point, we have covered what might be called the conventional core of C. With this handful of building blocks, it's possible to write useful programs of considerable size, and it is probably a good idea if you paused long enough to do so. The exercises that follow are intended to give you suggestions for programs of somewhat greater complexity than the ones presented in this chapter. After you have this much C under control, it will be well worth your effort to read on, for the features covered in the next few chapters are where the power and expressiveness of the language begin to become apparent.

This work is based on the 1978 C programming book written by Brian W. Kernighan and Dennis M. Ritchie. Their book is copyright All Rights Reserved by AT&T but is used in this work under fair use because of the book's historical and scholarly significance, its lack of availability, and the lack of an accessible version of the book. The book is augmented in places to help understand its right place in a historical context amidst the major changes of the 1970s and 1980s as computer science evolved from a hardware-first vendor-centered approach to a software-centered approach where portable operating systems and applications written in C could run on any hardware. This is not the ideal book to learn C programming because the 1978 edition does not reflect the modern C language. Using an obsolete book gives us an opportunity to take students back in time and understand how the C language was evolving as it laid the groundwork for a future with portable applications.

Welcome to Chapter 2: Types, Operators, and Expressions. Again, I'm not going to tell you everything in the book—I want you to read the book; the book does a great job. I'm just going to call your attention to some things that might seem a little bit weird if you're coming from a language like Python or JavaScript or even PHP, where things are objects and you don't even notice it—you've been using objects your whole career and you didn't even realize it.

We're going to talk about data types and storage allocation. One of the things that you just got to—part of what I love about teaching this historical view on C is that we have to talk about storage allocation. `float` and `double` worked out pretty well, partly because in the early days of C they did them all in software, so they just made them easy and they made them work well. They weren't expected to be fast. The things that they wanted to be super fast were like the integer and byte data—character data. Type conversion, and then there's a story that connects integer division in Python 2 and all that pain of Python 3 and how division changed and why it was the way it was and how that worked. Again, it has to do with performance and simple decisions that got made.

Sadly, bitwise logical operations—we'll talk about them. You're probably not going to use them, but it's really important in a historical context to understand why they were so thorough. It really had to do with the fact that because of word-oriented computers switching to character-oriented computers, all of us programmers were thinking in words. If we didn't see shifting and masking and bitwise stuff, we'd be like, "I can't program in this thing," because a lot of our work in those word-oriented computers was masking and shifting. So it's like we had to have it. We didn't use it as much as we could have thought.

Let's start with division. In the good old days, we were not worried too much about doing division. If you were doing division and you cared about the division, you were probably doing it in floating point because you were doing scientific computing, and you did that on supercomputers—you didn't do that on general-purpose computers. Unix is really designed for general-purpose computers, and in general-purpose computers you thought to yourself, "You know, why is division that important?" I'm sure they made some decision somewhere—I do not know why. It probably had to do with one of the computers they were working with had truncating division in hardware and non-truncating division in software, or rounding division, or whatever. A lot of those computers didn't even have fast floating point, so some of the computers they were working on did all the floating point in software, and maybe they even did integer division in software with loops and stuff. We don't know—I don't exactly know—but they made this decision to do integer division truncating. This was one of the biggest things of going from Python 2 to Python 3 that was the most painful.

Python 2 was over 25 years old, and it wasn't that long after C that Python 2 was written. Python 2 was written in C, and the Python 2 to Python 3 transition was a big deal. It took a long time—it took 12 years to get there. Python 2 was like the greatest thing ever except for a few things. Because Python 2 was so related to C, the strings in Python 2 natively were ASCII, not Unicode, which meant it couldn't even do like Spanish characters, let alone Asian characters. `print` was part of the language, and the programmers got a lot of help—they got automated code converters and syntax checkers and they did all kinds of things where they would take certain libraries like the `print` function and then would put it in Python 3, then we backport it to Python 2 so you could like switch from using the `print` statement to the `print` function. There were lots of things that made this transition as easy as possible. The one thing that they really never could crack and we just had to bite the bullet and get used to it was Python 2 returns integer and the division is truncated. So if you do 3/4, 3 divided by 4 is zero in Python 2, and in Python 3 it's integer 3 divided by integer 4 becomes floating point 0.75 because that's what calculators do. Python 2 division truncated because it didn't seem like it mattered much back in the '80s. C integer division truncated—so 3/4 in C was zero, and 3/4 integer, 3/4s was zero in C, and so it was in Python. 20-plus years later, that was the one thing we couldn't autoconvert, and Python 3 does it the way Python does.

It's less of a problem in C because C is actually a strongly typed language, which means if I wanted to say 3 over 4, I knew whether it was integers or floats and I could force that. But in Python, you just have a variable, and so it imputes the variable type from the result of that expression, whereas C has got to declare `x` as a `float` or a `double` or an `int`. So when a C programmer writes a division, they need to know—they already know that they have to cast the values or use float constants to trigger type conversion in expressions. As you're looking through the chapters, seeing these type conversions and casting—that's the kind of problem that was solved, but then Python simplified it and then made it really kind of yucky, and then they had to fix it. It's better in Python 3, and most of you have just learned Python 3, so consider yourself lucky.

Another thing they talk about a lot, and it has to do with as we start thinking about storage allocation on a bit-by-bit basis, we tend to need to know how to represent and print things out not just in base 10. It really has to do with the fact that base 8 and base 16 are better at printing out binary data. 10 is the number like where you know how many pizzas do you want—"I want 16 pizzas" or "22 pizzas"—it's our natural way humans think. To talk about bases, let's start by just reviewing what base 10 means: there is the ones place and the tens place, and of course later there's hundreds and thousands. The number 42 represents 4 tens, so you can think of it as 4 * 10 which is 40, and then the ones place is two more—so 42 is 40 + 2, which is kind of redundant; we do that instinctively.

Now let's take a look at base 8. 42 in base 10 is 52 in base 8. What base 8 is really doing is it means that the digits in the two places means something different: the 5 in 52 represents 8s, so there's five 8s in this number that we're dealing with and two ones, and so 5 *8 is 40 and 2* 1 is 2, and so converting from 52 base 8 to 52 base 10 we get to 42. We used base 8, and again base 8 lines up perfectly with base 2 because three base 2 digits equals one base 8 digit. I did a lot of base 8 in the early days, but base 16 is really the way we tend to do it now because it's a little more dense. The rightmost place is still the ones, and the next place is the 16s. So the 2 in the 16s place represents 2 * 16 or 32, and then what's left over is 10, which we represent with an A. 10 + 32 is 42. The problem is we only have digits 0 through 9, so by convention 10 is A, 11 is B, 12 is C, 13 is D, 14 is E, and 15 is F. F is all ones—it's four ones. I can convert hex to base 2 very quickly, and if I need to look at some dump of some memory, I can dump it in HEX and then I can convert it to base 2. Converting back and forth between base 16 and base 2 is a bit of a trick, and I don't really care if you do much of this. You can grab this sample code and play with it—this is a conversion from base 10 number like 1234 to base 8 and then base 16.

The way this one does it is it converts the number from the rightmost number up to the low digit up to the high digit. You use the modulo function, so you take your number 1234 and you take it modulo 8 and what's left over as remainder is 2, so that's the far right number in the new one. Then you chop it off with integer division and see what's left, and that's 154. You accumulate the 2 in the converted number, then you take the modulo of 154 modulo 8 and you get 2, then you chop off the next 8 with integer divide by 8 and you get 19. Now your bottom two digits are 22, then you do 19 modulo 8 and you get 3, and that next digit from the right is a 3, then you divide by 8 to get what's left over and that's below 8, so the fourth digit from the right is a 2. So 1234 in base 8 is 2322.

You can do the exact same thing with base 16; the difference is you got to look up the digits because base 16 needs the A B C D E F. I make a little string—now we're talking Python here—and so we do repeatedly modulo 16, integer divide by 16, modulo 16, integer divide by 16, modulo 16, integer divide by 16. We take 1234 and when we convert it to base 16 it comes up from the bottom as 2 D 4, which we read as 4D2. That's just an algorithm that converts these. You tend to use this modulo, and that's how you convert from one base to another. It's not critical in this class; we're not going to spend a lot of time converting bases, but we just need to be aware that because there was so much awareness of how bits were stored, we tended to print a lot of stuff out in hexadecimal or in base 8. I just want you to know what those things are.

If you look for example at the ASCII chart that we've already seen, you see that it shows us that the letter A is 65, and in HEX it's 41, and in octal it's 101, and in base 2 or binary it's one and a bunch of zeros and a one. This is just something that—you know, in the old days you had to be just much more aware of the real bits inside the computer, and hex and octal were better ways to sort of know what the bits were.

Now another thing that C really was one of the early innovative languages was byte-addressable computers. We don't think much—everything's a string and we can look at the characters in the string—but in the old days before C and the generation of computers that kind of triggered C, we didn't have characters. You couldn't in the hardware load a character; you could only load a word and then you had to find the character within the word. The language that really was the immediate precursor to C was the B language, and the difference was the B language was a really cool low-level word-oriented language, and then the C language came from B and became a byte-oriented language. C sort of like said, "We're going to do byte addressing."

If I take a look at the way I had to do character support in a CDC 6500, which is the computer I was using in like 1975, 1976, it was a scientific computer. It barely cared about printing characters—it didn't even have lowercase. It had 60-bit words and packed six-bit uppercase characters into those words, and it used a series of zeros to fill it up. If I put the word "HELLO WORLD" into the CDC 6500, it took two words: "HELLO " (with a space) and "WORLD" were packed into the first word, and "D" was in the second one. Then we did what was called zero-filling—the rest of those characters were all zeros, the integer zero 0000000000. If I wanted to know what the fifth character of this two-word string was, like the O for example, you would create a mask, and in that mask you would have zeros where you wanted to get rid of stuff and ones where you wanted to copy stuff. You would take "HELLO WORLD" and you'd run it through this mask with the bits in the right position, and then you would get the O and all zeros in the rest of the word, and then you would have to shift it half the way down because there were 10 characters, so you had to shift it five characters to the right, and then you would have the letter O in the bottom six bits of that word. Then I could write an `if` statement. That's how I would say if the fifth character is the letter O—I had to extract the fifth character by hand. You can imagine how happy I was when I began to see programming languages that allowed me to use more of an array syntax and say `string[5]` or even in this case `string[4]`, but I could treat characters as an array. The notion of a character array for me in 1977 was like, "What? You couldn't do that." A whole generation of programmers went through their entire career without having to do any masking and shifting. This chapter is going to talk to you about it, and you might say, "Well, if C was so good at doing it for you, why did they show it?" That is because people like me would not have had respect for this language if it weren't for the fact that they had good masking and shifting, because we were doing that all the time in these word-oriented computers and word-oriented languages. Just as C and Unix were making the world safe for characters, then we had this other problem—I'm only going to talk a little bit about this, just don't worry about it—the concept of endianness. If you're loading words, do you load them with the least significant digits first or the most significant digits first? Most computers were big-endian, and big-endian to us software developers made the most sense because that's how we thought it would lay out. But it turns out that a few processors wanted to load the low end of the integer first so they could start the addition while bringing in the high end and they could overlap the load and the add. Intel, which in those days wasn't all that popular but they were so interested in the microprocessor performance that they became little-endian so that loading and addition were fast, and we've been stuck with a lot of little-endian microprocessors since then. Big-endian and little-endian—it's one of the harder things to solve, really. I'm going to show you some code; I really just want you to feel sorry for those of us who had to figure out little-endian and big-endian. Let me just give you an outline of what this code is doing—I'm not going to walk through it in detail; it just is kind of scary, and you're not even going to understand most of this code until Chapter 5. Let's just talk a little bit about the bits and how masking and shifting would have worked if we didn't have character arrays.

What I'm doing in this program is I'm creating a character array. The length of this character array is "Hello World" plus one for the terminator—H E L L O space W O R L D—so 11 + 1 should be 12 characters are allocated. What I'm doing in this next line that says `int *si = (int *)s` is I'm actually saying I want to take the same storage and pretend it's an integer array. That line takes the address of the beginning of the first character and convert it from a pointer to a character (which is `char *s`—a pointer to a character) and have it be a pointer to an integer. Again, I'm sort of jumping ahead in Chapter 5, so I'm not expecting to understand all this—I'm just making you aware of it. In those first two lines, I've got a character array and an integer array. This is a 32-bit integer, and so that means that the characters are stuck into 32-bit integers in a little-endian way. If you look, that means that if you just look at memory from left to right, the first character that comes out is the L. You can see the little-endian—which in your mind should think it's shifted, but it's because this is running on a little-endian computer, and different computers will give you different results. This is a little-endian example. You can see with masking and shifting where I'm going to try to get the E out, which would normally be the second character but it's kind of the second from the bottom of the first integer. What I do is I make a mask, and I'm going to print this out. I take `0xFF`, which is eight bits of ones, and then I shift it up eight characters to the left, and you can see that in the printout. Then I mask out that character which is the E, but then it's in the wrong position, and then I have to take that masked result and I have to shift it back down eight so that it's in the bottom part. Now I can check to see what that letter is. This is how I would pull out the second character of a string so I could check to see if it's an E, because I can't compare directly the second character of a string—in Python you're like, "Why are we doing this?" That's why you build a string class instead of use a character array for this. I made it even worse by like starting with taking a character array and viewing it as an integer array and then playing with the integers. You don't have to understand this—just be thankful that you use Python, and if you don't use Python, use C, and whether it's a big-endian or a little-endian machine, you can treat an array of characters as an array of characters and you can get the third one or the fifth one with square bracket notation.

Storage allocation, storage allocation, storage allocation. A summary of this lecture is we talked about number base conversion, we talked a little bit about division—why the Python 2 integer division happened, I don't really have a really good answer for that—the concept of integers and words and bytes and masking and shifting and characters. Just because these topics are covered in this chapter and they will feel very foreign to you and unnatural, just give them a shot, read through them, understand them, and they'll make sense later. Later we're going to learn about structures and pointers and addresses and advancing and stuff like that. It'll all make a lot more sense coming up.

Welcome to C Programming for Everybody. My name is Charles Severance, and this is my reading of the 1978 C programming book written by Brian Kernighan and Dennis Ritchie. At times, I add my own interpretation of the material from a historical perspective.

## Chapter 2: Types, Operators, and Expressions

Variables and constants are the basic data objects manipulated in a program. Declarations list the variables to be used and state what type they have, and perhaps what their initial values are. Operators specify what is to be done to them. Expressions combine variables and constants to produce new values. These are the topics of this chapter.

### 2.1 Variable Names

Although we didn't come out and say so, there are some restrictions on variable and symbolic constant names. Names are made up of letters and digits; the first character must be a letter. The underscore `_` counts as a letter; it is useful for improving the readability of long variable names. Upper and lower cases are different. Traditional C practice is to use lowercase for variable names and all uppercase for symbolic constants. Only the first eight characters of an internal name are significant, although more may be used. For external names such as function names and external variables, the number must be less than eight because external names are used by various assemblers and loaders. Appendix A lists the details. Furthermore, keywords like `if`, `else`, `int`, `float`, etc. are reserved; you can't use them as variable names, and they must be in lower case.

I would note that in modern C-like languages, the limitation of the first eight characters of a variable name being unique has been extended in most C variants to at least 30 characters of a variable being treated as unique. The character limitation was to reflect the typical limitation of identifier length in assembly language programming and runtime linkers of the time. Naturally, it's wise to choose variable names that mean something, that are related to the purpose of the variable, and are unlikely to get mixed up typographically.

### 2.2 Data Types and Sizes

There are only a few basic data types in C:

- `char`: a single byte, capable of holding one character in the local character set
- `int`: an integer, typically reflecting the natural size of integers on the host machine
- `float`: single-precision floating point
- `double`: double-precision floating point

In addition, there are a number of qualifiers which can be applied to `int`: `short`, `long`, and `unsigned`. `short` and `long` refer to different sizes of integers. `unsigned` numbers obey the arithmetic of modulo 2^n where n is the number of bits in an `int`; `unsigned` numbers are always positive. The declarations for qualifiers look like:

```c
short int x;
long int y;
unsigned int z;
```

The word `int` can be omitted in such situations, and typically is.

The precision of these objects depends on the machine at hand. The table below shows some representative values. On a DEC PDP-11: a `char` is 8 bits, an `int` is 16, a `short` is 16, a `long` is 32, a `float` is 32, and a `double` is 64. On a Honeywell 6000, which uses ASCII character set: a `char` is 9 bits, an `int` is 36 bits, a `short` is 36 bits, a `long` is 36 bits, a `float` is 36 bits, and a `double` is 64 bits. On the IBM 370, which is EBCDIC in its character set: a `char` is 8 bits, an `int` is 32 bits, a `short` is 16 bits, a `long` is 32 bits, a `float` is 32 bits, and a `double` is 64 bits, and so on. The intent is that `short` and `long` should provide different lengths of integers where practical; `int` will normally reflect the most natural size of a particular machine. As you can see, each compiler is free to interpret `short` and `long` as appropriate for their own hardware. About all you should count on is that `short` is no longer than `long`.

In this table, we see that in the mid-1970s, C was designed to support a range of computer generations. The PDP-11 was a common previous-generation computer that had less memory, so variable sizes were kept small. The more modern computers in the chart had a bit more memory and could afford to have slightly larger sizes. The idea of a "natural size" is the size that could be loaded, computed, and stored in usually a single machine language instruction. You knew as a programmer that when you used `int`, the machine code you would generate would not need to include extra instructions for a simple line of code like `x = x + 1;`.

Modern `int` values in C are 32 bits long, and `long` values are 64 bits long. Even though modern computers can do 64-bit computations in a single instruction, using the shorter `int` type when appropriate can save on memory storage and memory bandwidth. Interestingly, the length of a 32-bit `int` leads to a Unix and C problem with dates that is called the Year 2038 problem. A common way to represent time in Unix C programs was as a 32-bit integer of the number of seconds since January 1, 1970. It was quick and easy to compare or add or subtract these second-counter dates in code and even in databases, but the number of seconds since January 1, 1970 will overflow a 32-bit number on the 19th of January in 2038. By now, in order to avoid problems, most systems have converted to storing these number-of-second values in `long` or 64-bit values, which gives us almost 300 billion years until we need to worry about overflowing second time counters again.

Back when C was developed, we had two different character sets and two different character variable lengths. The world generally standardized on the ASCII character set for the core Western characters and the Unicode UTF-8 to represent all characters in all languages worldwide, but that is a story for another time. For now, just think of the `char` type as also a byte type; it is 8 bits in length and can store ASCII. Modern languages like Python or Java have excellent support for wide character sets. In our historical look at C, we will not cover wide or multi-byte characters.

Also, if you look at the `float` and `double` types, you will see different bit sizes. Even worse, each of these computers in the 1970s did floating-point computation using slightly different hardware implementations, and the same code run on different computers would give slightly different results and have unpredictable behavior on overflow, underflow, and other extraordinary floating-point operations. This was solved by the introduction of the IEEE 754 standard in 1985, which standardized floating-point format. This standardized both the length of the `float` and the `double` but also ensured that the same set of floating-point calculations would produce the exact same result on different processors.

### 2.3 Constants

`int` and `float` constants have already been disposed of, except to note that the usual 123.456e-7 or 0.12E3 scientific notation for floats is also legal. Every floating-point constant is taken to be `double`, so the `e` notation serves for both `float` and `double`. `long` constants are written in the style `123L`. An ordinary integer constant that is too long to fit into an `int` is also assumed to be a `long`. There is a notation for octal and hexadecimal constants: a leading zero on an `int` constant implies octal, and a leading `0x` or `0X` indicates hexadecimal. For example, the decimal 31 can be written as `037` in octal and `0x1f` or `0x1F` in hexadecimal. Hexadecimal and octal constants may also be followed by the letter `L` to make them `long`.

A character constant is a single character written in single quotes, as in `'x'`. The value of the character constant is the numeric value of the character in the machine's character set. For example, in the ASCII character set, `'0'` is 48, and in EBCDIC, `'0'` is 240—both quite different from the numeric value zero. Writing `'0'` instead of a numeric value like 48 or 240 makes the program independent of the particular value. Character constants participate in numeric operations just like any other numbers, although they are most often used in comparisons with other characters. A later section treats conversion rules.

Certain non-graphic characters can be represented in character constants by escape sequences like `\n` for newline, `\t` for tab, `\0` for null, `\\` for backslash itself, and `\'` for single quote, etc. These look like two characters but they're actually only one. In addition, an arbitrary byte-sized bit pattern can be generated by writing `'\ooo'` where `ooo` is one to three octal digits, as in:

```c
#define FORM_FEED '\014'   /* ASCII form feed */
```

We mentioned form feed here because in the 1970s, we sent much of our output to printers—physical printers. A form feed was the character we would send to the printer to advance to the top of a new page. The character constant `'\0'` represents the character with the value zero. `'\0'` is often written instead of zero to emphasize the character nature of some expression.

A constant expression is an expression that only involves constants. Such expressions are evaluated at compile time rather than runtime, and accordingly may be used in any place a constant may be, as in:

```c
#define MAXLINE 1000
char line[MAXLINE + 1];
```

or:

```c
seconds = 60 * 60 * hours;
```

A string constant is a sequence of zero or more characters surrounded by double quotes, as in:

```c
"I am a string"
```

or `""` which is a way to show an empty string. The quotes are not part of the string but only serve to delimit it. The same escape sequences used for character constants apply in strings; `\"` represents the double quote character.

Technically, a string is an array whose elements are single characters. The compiler automatically places the null character `\0` at the end of each such string so programs can conveniently find the end. This representation means that there is no real limit on how long a string can be, but programs have to scan one to completely determine its length. The physical storage required is one more location than the number of characters written between the quotes. The following function `strlen`, taking the parameter `s`, returns the length of the character string `s`, excluding the terminal `\0`:

```c
strlen(s)
char s[];
{
    int i;

    i = 0;
    while (s[i] != '\0')
        ++i;
    return(i);
}
```

Be careful to distinguish between the character constant and a string that contains a single character. `'x'` is not the same as `"x"`. The former is a single character, used to produce the numerical value of the letter X in the machine's character set; the latter is a character string that contains one character (the letter X) and a `\0`.

### 2.4 Declarations

All variables must be declared before use, although certain declarations can be made implicitly by context. A declaration specifies a type and is followed by a list of one or more variables of that type, as in:

```c
int lower, upper, step;
char c, line[1000];
```

Variables can be distributed among declarations in any fashion; the list above could be equally well written as:

```c
int lower;
int upper;
int step;
char c;
char line[1000];
```

The latter form takes more room but is convenient for adding a comment to each declaration or for subsequent modifications.

Variables may also be initialized in their declaration, although there are some restrictions. If the name is followed by an equal sign and a constant, that serves as an initializer, as in:

```c
char backslash = '\\';
int i = 0;
float eps = 1.0e-5;
```

If the variable in question is external or `static`, the initialization is done once only, conceptually before the program starts executing. Explicitly initialized automatic variables are initialized each time the function they are in is called. Automatic variables for which there is no explicit initializer have undefined (that is, garbage) values; external and `static` variables are initialized to zero by default. But it is a good style to state the initialization anyway. We will discuss initialization further as new data types are introduced.

### 2.5 Arithmetic Operators

The binary operators are `+`, `-`, `*`, `/`, and the modulus operator `%`. There is a unary minus but no unary plus. Integer division truncates any fractional part. The expression `x % y` produces the remainder when `x` is divided by `y`, and is thus zero when `y` divides `x` exactly. For example, a year is a leap year if it is divisible by 4 but not by 100, except years divisible by 400 are leap years. Therefore:

```c
if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0)
    /* it's a leap year */
else
    /* it's not */
```

The `%` operator cannot be applied to `float` or `double`.

The `+` and `-` operators have the same precedence, which is lower than the identical precedence of `*`, `/`, and `%`, which are in turn lower than unary minus. Arithmetic operators group from left to right. A table at the end of this chapter summarizes precedence and associativity for all operators. The order of evaluation is not specified for associative and commutative operators like `*` and `+`; the compiler may rearrange a parenthesized computation involving these. Thus `a + (b + c)` can be evaluated as `(a + b) + c`; this rarely makes any difference, but if a particular order is required, explicit temporary variables might be used. The action on overflow or underflow depends on the machine at hand.

I would note that the above paragraph allowing the compiler to reorder computations even in the presence of parentheses is known as the K&R C rearrangement license. As the authors state, it almost never makes a difference unless an expression contains a value computed in a function call or there is a pointer lookup to find a value for the computation that might fail. The rule was subtly adjusted in the ISO version of C, but ISO C still does not strictly force the order of otherwise commutative operations even in the presence of parentheses. The good news is that as long as you keep your expressions simple, you don't have to worry about this rule. Sometimes the real value of parentheses is to communicate your intentions to the human readers of your code. If you are writing code that depends on the order of overflow, function calls, and pointer dereferences in a single mathematical expression, perhaps you should break your expression into multiple statements.

### 2.6 Relational and Logical Operators

The relational operators are `>`, `>=`, `<`, `<=`. They all have the same precedence. Just below them in precedence are the equality operators `==` and `!=`, which have the same precedence. Relational operators have lower precedence than arithmetic operators, so expressions like `i < lim - 1` are taken as `i < (lim - 1)`, as would be expected.

More interesting are the logical connectives `&&` and `||` (`and` and `or`). Expressions connected by `&&` or `||` are evaluated left to right, and the evaluation stops as soon as the truth or falsehood of the result is known. These properties are critical in writing programs that work. For example, here is a loop from the input function `getline` which we wrote in Chapter 1:

```c
for (i=0; i<lim-1 && (c=getchar())!='\n' && c!=EOF; ++i)
    s[i] = c;
```

Clearly, before reading a new character, it is necessary to check that there's room to store it in the array, so the test `i < lim - 1` must be made first. Not only if this test fails must we not go on and read another character; similarly, it would be unfortunate if `c` were tested against `EOF` before `getchar` was called. The call must occur before the character `c` is checked.

The precedence of `&&` is greater than that of `||`, and both are lower than the relational and inequality operators, so expressions like:

```c
i < lim - 1 && (c = getchar()) != '\n' && c != EOF
```

needs no extra parentheses. But since the precedence of `!=` is higher than assignment, parentheses do need to be added in `(c = getchar()) != '\n'` to achieve the desired result.

Let's take a brief digression. One of the great debates of the 1970s was how to use structured programming to avoid any use of `goto` statements that lead to completely unreadable spaghetti code. Structured code was easier to read, debug, and validate. Structured code advocated for `if-then-else`, `else if`, `while`, and `do` loops (where the loop exit test was at the top or the bottom of the loops, respectively). There was a move from flowcharts with lines, boxes, and arrows to structured programming techniques like Nassi-Shneiderman diagrams that used nested boxes to emphasize the structured nature of the code. The proponents of each approach tended to approach the problem based on the language they used. ALGOL and Pascal programmers were strong advocates of structured programming, and those languages had syntax that encouraged the approach. Fortran programs had decades of flowchart use and style, with flowchart-style thinking intended to avoid full adoption of structured programming. Kernighan and Ritchie chose a middle path and made it so that C could support both approaches to avoid angering either side of the structured programming debate.

One area where the structured code movement kept hitting a snag was implementing a loop that reads a file and processes data until it reaches the end of file. The loop must be able to handle an empty file or no data at all. There are three ways to construct a read-and-process-until-EOF loop, and none of the approaches are ideal. The loop constructions that you can do are: a top-tested loop with a priming read before the loop; a bottom-tested loop with a read as the first statement in the loop and then `if-else` for the rest of the body of the loop; a top-tested infinite loop with a priming read and a middle test and exit; and a top-tested loop with a side-effect read in the test of the loop, which is the way that Kernighan and Ritchie chose to document in this chapter.

All of this serves to explain the syntax:

```c
while ((c = getchar()) != EOF) {
    /* body */
}
```

This construct is a top-tested loop, which most programmers prefer, and it folds the priming read and puts its value inside the variable `c`. But since `getchar` might also return `EOF`, we need to check if we actually receive no data at all and need to avoid executing the body of the loop or exit the loop. If `EOF` were defined as zero instead of minus one, the loop could have been written as:

```c
while (c = getchar()) {
    /* body */
}
```

Now the `getchar` function returns a character or zero, and the test itself is looking at the side-effect or residual value of the assignment statement to decide to start and/or continue the loop body. The problem with using zero for end-of-file is if you are reading a binary file like JPEG data, a zero character might make perfect sense and we would not want to incorrectly end the loop because of a zero character in input data that does not end a file. So we get the double parentheses syntax: the side-effect call to `getchar` and test the return value within the `while` test.

I'm quite confident that this is far more detail than you wanted in Chapter 2, but it is as good a time as any to understand how much thought goes into a programming language, how it is designed, and how it is documented. By the time we finish Chapter 3 and look at the `break` and `continue` statements, which are in languages like Python and Java, you will see that this 50-year-old structured programming debate is still unresolved in the minds of many software developers.

Back to the book: The unary negation operator `!` (logical negation) converts a non-zero or true operand into zero and a zero or false operand into one. A common use of `!`—which we often call "bang"—is in constructions like:

```c
if (!inword)
```

rather than:

```c
if (inword == 0)
```

It is hard to generalize about which of these two forms is better. Construction like `!inword` read quite nicely as "if not in word," but more complicated ones can be hard to understand.

### 2.7 Type Conversions

When operands of different types appear in expressions, they are converted to a common type according to a small number of rules. In general, the only conversions that happen automatically are those that make sense, such as converting an integer to a floating point in an expression like `f + i`. Expressions that don't make sense, like using a `float` in a subscript, are disallowed.

First, `char`s and `int`s may be freely intermixed in arithmetic expressions; every `char` in an expression is automatically converted to an `int`. This permits considerable flexibility in certain kinds of character transformations. One is exemplified by the function `atoi`, which converts a string of digits into its numeric equivalent:

```c
atoi(s)
char s[];
{
    int i, n;

    n = 0;
    for (i = 0; s[i] >= '0' && s[i] <= '9'; ++i)
        n = 10 * n + s[i] - '0';
    return(n);
}
```

As we discussed in Chapter 1, the expression `s[i] - '0'` gives the numeric value of the character stored in `s[i]` because the values of `'0'`, `'1'`, etc. form a continuously increasing positive sequence.

Another example of the `char` to `int` conversion is the function `lower`, which maps a single character to lowercase for the ASCII character set only; if the character is not an uppercase letter, `lower` is returned unchanged. Here's a function:

```c
lower(c)
int c;
{
    if (c >= 'A' && c <= 'Z')
        return(c + 'a' - 'A');
    else
        return(c);
}
```

This works for ASCII because the corresponding upper and lowercase letters are a fixed distance apart as numeric values, and each alphabet is contiguous; there is nothing but letters between A and Z. This later observation is not true of the EBCDIC character set on IBM 360/370 architectures, so this code fails on such systems; it converts more than letters.

There is one subtle point about the conversion of characters to integers: the language does not specify whether variables of type `char` are signed or unsigned quantities. When a `char` is converted to an `int`, can it ever produce a negative number? Unfortunately, this varies from machine to machine, reflecting differences in architecture. On some machines (PDP-11, for instance), a `char` whose leftmost bit is one will be converted to a negative integer using sign extension; on others, a `char` is promoted to an `int` by adding zeros at the left end and is thus always positive. The definition of C guarantees that any character in the machine's standard character set will never appear to be negative, so these characters may be used freely in expressions as positive quantities. But arbitrary bit patterns stored in character variables may appear to be negative on some machines yet positive on others.

The most common occurrence of this situation is when the value -1 is used for `EOF`. Consider the code:

```c
char c;
c = getchar();
if (c == EOF) ...
```

On a machine which does not do sign extension, `c` is always positive because it returns a `char`, yet `EOF` is negative; as a result, this test always fails. To avoid this, we have been careful to use `int` instead of `char` for any variable which holds a value returned by the function `getchar`. The real reason for using `int` instead of `char` is not related to any questions of possible sign extensions; it is simply that `getchar` must return all possible characters (so that it can be used to read arbitrary input) and in addition a distinct `EOF` value. Thus its value cannot be represented as a `char`, but must instead be stored as an `int`.

As an aside, since the book was written before the `getchar` function was standardized, the text is somewhat vague in this section. Shortly after the book was published, `getchar` was put into the `stdio.h` library and declared to return an integer so as to accommodate all possible characters and the integer -1 value to indicate end-of-file. The above code would be better written with `c` declared as an integer:

```c
int c;
c = getchar();
if (c == EOF) ...
```

While the conversion from `char` to `int` may or may not have sign extension (and yes, it still depends on the implementation 50 years later), the conversion from `int` to `char` is predictable, with the top bits being simply discarded. If you're using the library function `gets` to read a file line by line, we don't need to worry about this conversion since `gets` returns a pointer to a character array (i.e., a string); it indicates it has reached end-of-file by returning the null pointer—i.e., there is no more data to give back.

Back to the textbook: Another useful form of automatic type conversion is that relational expressions like `i > j` and logical expressions constructed by `&&` and `||` are defined to have the value 1 if true and 0 if false. Thus the assignment:

```c
isdigit = c >= '0' && c <= '9';
```

sets the variable `isdigit` to 1 if `c` is a digit and 0 if it's not. In the `if` test of a test part of an `if`, `while`, or `for`, "true" just means non-zero.

Implicit arithmetic conversions work much as expected. In general, if an operator (like `+` or `*` for multiplication) which takes two operands (i.e., a binary operator) has operands of different types, the lower type is promoted to the higher type before the operation proceeds, and the result is the higher type. More precisely, for each arithmetic operator, the following sequence of conversion rules is applied:

- `char` and `short` are converted to `int`, and `float` is converted to `double`.
- Then if either operand is `double`, the other is converted to `double` and the result is `double`.
- Otherwise, if either operand is `long`, the other is converted to `long` and the result is `long`.
- Otherwise, if either operand is `unsigned`, the other is converted to `unsigned` and the result is `unsigned`.
- Otherwise, the operands must be `int`, and the result is `int`.

Note that all `float` values in an expression are converted to `double`; all floating-point arithmetic in C is done in double precision. Conversions take place across assignments; the value of the right side is converted to the type of the left, which is the type of the result. A character is converted to an integer either by sign extension or not, as described above. The reverse operation in `char` is well-behaved; excess high-order bits are simply discarded. Thus if `i` is an `int` and `c` is a `char`, then `i = c;` and `c = i;` both work; the value of `c` is unchanged (whether or not sign extension is involved). If `x` is `float` and `i` is `int`, then `x = i;` and `i = x;` both cause conversions: `float` to `int` causes truncation of any fractional part; `double` is converted to `float` by rounding; longer `int`s are converted to shorter ones or to `char`s by dropping excess high-order bits.

Since a function argument is an expression, type conversions also take place when arguments are passed to functions. In particular, `char` and `short` become `int`, and `float` becomes `double`. That is why we have declared function arguments to be `int` and `double` even when the function is called with `char` and `float`.

Finally, explicit type conversions can be forced (coerced) in any expression with a construct called a cast. In the construction:

```c
(type_name) expression
```

the expression is converted to the named type by the conversion rules above. The precise meaning of a cast is in fact as if the expression were assigned to a variable of the specified type, which is then used in place of the whole construction. For example, the library square root `sqrt` expects a `double` argument and will produce nonsense if inadvertently handed something else. So if `n` is an integer:

```c
sqrt((double) n);
```

converts `n` to `double` before passing it to `sqrt`. Note that the cast produces the value of `n` in the proper type; the actual content of `n` is not altered. The cast operator has the same precedence as other unary operations, as is summarized in the table at the end of this chapter.

### 2.8 Increment and Decrement Operators

C provides two unusual operators for incrementing and decrementing variables. The increment operator `++` adds one to its operand; the decrement operator `--` subtracts one. We have frequently used `++` to increment variables, as in:

```c
if (c == '\n')
    ++nl;
```

The unusual aspect is that `++` and `--` may be used either as prefix operators (i.e., before the variable, as in `++n`) or postfix (after the variable, as in `n++`). In both cases, the effect is to increment `n`. But the expression—the residual value of the expression—`++n` increments `n` before using its value, while `n++` increments `n` after its value has been used. This means that in a context where the value is used (not just the effect), `++n` and `n++` are different. If `n` is 5, then:

```c
x = n++;
```

sets `x` to 5 (the old value), but:

```c
x = ++n;
```

sets `x` to 6 (the new value). In both cases, `n` becomes 6.

The increment and decrement operators can only be applied to variables; an expression like `(i+j)++` is illegal. In a context where no value is wanted, just an incrementing effect (as in `if (c == '\n') nl++;`), choose prefix or postfix according to taste. But there are situations where one or the other is specifically called for. For example, consider the function `squeeze(s, c)` which removes all occurrences of the character `c` from the string `s`:

```c
squeeze(s, c)
char s[];
int c;
{
    int i, j;

    for (i = j = 0; s[i] != '\0'; i++)
        if (s[i] != c)
            s[j++] = s[i];
    s[j] = '\0';
}
```

Each time a non-`c` character is encountered, it is copied into the current `j` position, and only then is `j` incremented to be ready for the next character. This is exactly equivalent to:

```c
if (s[i] != c) {
    s[j] = s[i];
    j++;
}
```

Another example of a similar construction comes from the `getline` function we wrote in Chapter 1, where we can replace:

```c
if (c == '\n') {
    s[i] = c;
    ++i;
}
```

by the far more compact:

```c
if (c == '\n')
    s[i++] = c;
```

In a third example, the function `strcat` concatenates the string `t` to the end of the string `s`. `strcat` does assume that there's enough space in `s` to hold the combination. Here's the code:

```c
strcat(s, t)
char s[], t[];
{
    int i, j;

    i = j = 0;
    while (s[i] != '\0')   /* find the end of s */
        i++;
    while ((s[i++] = t[j++]) != '\0')
        ;   /* copy the rest of t into s */
}
```

As each character is copied from `t` to `s`, the postfix `++` is applied to both `i` and `j` to make sure they are in position for the next pass through the loop.

### 2.9 Bitwise Logical Operators

C provides a number of operators for bit manipulation. These may not be applied to `float` or `double`:

- `&` is bitwise AND
- `|` is bitwise inclusive OR
- `^` is bitwise exclusive OR
- `<<` is left shift
- `>>` is right shift
- `~` is one's complement (unary operator)

The bitwise AND operator `&` is often used to mask off some set of bits, for example:

```c
c = n & 0177;
```

sets to zero all but the lower seven bits of `n`. The bitwise OR operator `|` is used to turn bits on:

```c
x = x | mask;
```

sets to one in `x` the bits that are set to one in `mask`.

You should carefully distinguish the bitwise operators `&` and `|` from the logical connectives `&&` and `||`, which imply left-to-right evaluation of a truth value. For example, if `x` is 1 and `y` is 2, then `x & y` is zero while `x && y` is one. Think about that for a moment.

The shift operators `<<` and `>>` perform left and right shifts respectively of their left operand by the number of bit positions given by the right operand. Thus `x << 2` shifts `x` left by two positions, filling the vacated bits with zero; this is equivalent to multiplication by 4. Right shifting an unsigned quantity fills the vacated bits with zero; right shifting a signed quantity will fill the sign bits (arithmetic shift) on some machines (such as PDP-11) and zero bits (logical shift) on others.

The unary operator `~` yields the ones complement of an integer—that is, it converts each 1 bit into a 0 bit and vice versa. This operator typically finds use in expressions like:

```c
x & ~077
```

which masks the last six bits of `x` to zero. Note that `x & ~077` is independent of word length and is thus preferable to, for example, `x & 0177700`, which assumes that `x` is a 16-bit quantity. The portable form involves no extra cost since `~077` is a constant expression and thus evaluated at compile time.

To illustrate the use of some of the bit operators, consider the function `getbits(x, p, n)` which returns the right-adjusted `n`-bit field of `x` that begins at position `p`. We assume that bit position 0 is at the right end and that `n` and `p` are sensible positive values. For example, `getbits(x, 4, 3)` returns the three bits in bit positions 4, 3, and 2, right-adjusted. Here we go with the code:

```c
getbits(x, p, n)
unsigned x, p, n;
{
    return((x >> (p + 1 - n)) & ~(~0 << n));
}
```

`x >> (p + 1 - n)` moves the desired field to the right end of the word. Declaring the argument `x` to be `unsigned` ensures that when it is right shifted, vacated bits will be filled with zeros, not sign bits, regardless of the machine the program is run on. `~0` is all one bits; shifting it left `n` bit positions with `~0 << n` creates a mask with zeros in the rightmost `n` bits and ones everywhere else; complementing that with `~` makes a mask with ones in the rightmost `n` bits.

Bitwise operators may seem unnecessary for modern computers, but if you look at the internal structure of TCP/IP packets, the values are packed very tightly into the headers in order to save space. C made it possible to write portable TCP/IP implementations on a wide range of hardware architectures. Bitwise operators also play an important role in encryption, decryption, and checksum calculations. Modern languages like Java and Python support bitwise operators following the same patterns that we established in C, so that things like TCP/IP and encryption algorithms can also be implemented in these languages. By defining these operators, it kept software developers from needing to write non-portable assembly language to implement these low-level features in operating systems and libraries.

### 2.10 Assignment Operators and Expressions

Expressions such as `i = i + 2`, in which the left-hand side is repeated on the right, can be written in the compressed form:

```c
i += 2;
```

using an assignment operator like `+=`. Most binary operators (operators that have a left and right operand) have a corresponding assignment operator `op=`, where `op` is one of:

`+` `-` `*` `/` `%` `<<` `>>` `&` `^` `|`

If `e1` and `e2` are expressions, then:

```c
e1 op= e2
```

is equivalent to:

```c
e1 = e1 op e2
```

except that `e1` is only computed once. Note the parentheses around `e2`: `x *= y + 1` is actually `x = x * (y + 1)` rather than `x = x * y + 1`.

As an example, function `bitcount` counts the number of 1 bits in its integer argument:

```c
bitcount(n)
unsigned n;
{
    int b;

    for (b = 0; n != 0; n >>= 1)
        if (n & 01)
            b++;
    return(b);
}
```

Quite apart from its conciseness, assignment operators have the advantage in that they correspond better to the way people think. We say "add 2 to `i`" or "increment `i` by 2," not "take `i`, add 2, and put the result back in `i`." Thus `i += 2`. In addition, for a complicated expression like:

```c
yyval[yypv[p3 + p4] + yypv[p1 + p2]] += 2;
```

the assignment operator makes the code easier to understand, since the reader doesn't have to check painstakingly that two long expressions are indeed the same, or wonder why they're not. An assignment operator may even help the compiler to produce more efficient code.

We have already used the fact that the assignment statement has a side-effect value and can occur in expressions. The most common example is:

```c
while ((c = getchar()) != EOF)
    /* ... */
```

Assignments using other assignment operators (`+=`, `-=`, etc.) can also occur in expressions, although it's a less frequent occurrence. The type of an assignment expression is the type of its left operand.

### 2.11 Conditional Expressions

The statements:

```c
if (a > b)
    z = a;
else
    z = b;
```

compute `z` as the maximum of `a` and `b`. The conditional expression, written with the ternary operator `?:`, provides an alternate way to write this and similar constructions. In the expression:

```c
e1 ? e2 : e3
```

the expression `e1` is evaluated first. If it is non-zero (true), then the expression `e2` is evaluated, and that is the value of the conditional expression; otherwise `e3` is evaluated, and that is the value. Only one of `e2` and `e3` are evaluated.

Thus to set `z` to the maximum of `a` and `b`, we say:

```c
z = (a > b) ? a : b;
```

and this implements `z = max(a, b)`. It should be noted that the conditional expression is indeed an expression and can be used just as any other expression. If `e2` and `e3` are different types, the type of the result is determined by the conversion rules described earlier in this chapter. For example, if `f` is a `float` and `n` is an `int`, then the expression:

```c
(n > 0) ? f : n
```

is of type `double` regardless of whether `n` is positive or not. Parentheses are not necessary around the first expression of a conditional expression since the precedence of `?:` is very low, just above assignment; they are advisable anyway, however, since they make the condition part of the expression easier to see.

The conditional expression often allows succinct code. For example, this loop prints `n` elements of an array, 10 per line, with each column separated by one blank, and with each line (including the last) terminated by exactly one newline:

```c
for (i = 0; i < n; i++)
    printf("%6d%c", a[i], (i % 10 == 9 || i == n-1) ? '\n' : ' ');
```

A newline is printed after every 10th element and after the nth; all other elements are followed by one blank. Although this might look tricky, it's instructive to try to write it without the conditional expression.

### 2.12 Precedence and Order of Evaluation

The table below summarizes the rules for precedence and associativity of all operators, including those which we have not yet discussed. Operators on the same line have the same precedence; rows are in order of decreasing precedence:

1. `() [] -> .` (left to right)
2. `! ~ ++ -- - (type) * & sizeof` (right to left)
3. `* / %` (left to right)
4. `+ -` (left to right)
5. `<< >>` (left to right)
6. `< <= > >=` (left to right)
7. `== !=` (left to right)
8. `&` (left to right)
9. `^` (left to right)
10. `|` (left to right)
11. `&&` (left to right)
12. `||` (left to right)
13. `?:` (right to left)
14. `= += -= etc.` (right to left)
15. `,` (left to right)

The operators `->` and `.` are used to access members of structures; they'll be covered in Chapter 6, along with `sizeof` in Chapter 5. In Chapter 5, we'll discuss `*` (indirection) and `&` (address of). Note that the precedence of the bitwise logical operators `&`, `^`, and `|` falls below `==` and `!=`. This implies that bit-testing expressions like:

```c
if ((x & mask) == 0) ...
```

must be fully parenthesized to get proper results.

As mentioned before, expressions involving one or more of the associative and commutative operators (`*`, `+`, `&`, `|`, `^`) can be rearranged even when parenthesized. In most cases, this makes no difference whatsoever. In situations where it might, explicit temporary variables can be used to force a particular order of evaluation.

C, like most languages, does not specify in what order operands of an operator are evaluated. For example, in a statement like:

```c
x = f() + g();
```

`f` may be evaluated before `g` or vice versa. Thus if `f` or `g` alters an external variable that the other depends on, `x` can depend on the order of evaluation. Again, intermediate results can be stored in temporary variables to ensure a particular sequence.

Similarly, the order in which function arguments are evaluated is not specified, so the statement:

```c
printf("%d %d\n", ++n, power(2, n));
```

is wrong; it can and often does produce different results on different machines, depending on whether or not `n` is incremented before `power` is called. The solution, of course, is to write:

```c
++n;
printf("%d %d\n", n, power(2, n));
```

Function calls, nested assignment statements, and increment and decrement operators cause "side effects"—some variable is changed as a byproduct of the evaluation of an expression. In any expression involving side effects, there can be subtle dependencies on the order in which variables taking part in the expression are stored. One unhappy situation is typified by the statement:

```c
a[i] = i++;
```

The question is whether the subscript is the old value of `i` or the new value. The compiler can do this in different ways and generate different answers depending on its interpretation. When side effects (i.e., assignment to actual variables) takes place is left to the discretion of the compiler, since the best order strongly depends on machine architecture.

The moral of this discussion is that writing code which depends on the order of evaluation is a bad programming practice in any language. Naturally, it is necessary to know what things to avoid, but if you don't know how they are done on various machines, that innocence may help to protect you. The C verifier `lint` will detect most dependencies on order of evaluation.

I would add that the real moral of the story is to use side-effect operators very carefully. They are generally only used in idiomatic situations, and then used with simple code. The authors are happy to tell you everything that you can do and see in great detail, and they are also suggesting that just because you can do something does not mean that you should do something. Remember that a key aspect of writing programs is to communicate with future human readers of your code, including you reading your own code in the future. With modern-day compilers and optimizers, you gain little performance by writing dense or obtuse code. Write the code to describe what you want done and let the compiler find the best way to do it. One of the reasons that a common senior project in many computer science degrees was to write a compiler is to make sure that all computer scientists understand that they can trust the compiler to generate great code.

This work is based on the 1978 C programming book written by Brian W. Kernighan and Dennis M. Ritchie. Their book is copyright All Rights Reserved by AT&T but is used in this work under fair use because of the book's historical and scholarly significance, its lack of availability, and the lack of an accessible version of the book. The book is augmented in places to help understand its right place in a historical context amidst the major changes of the 1970s and 1980s as computer science evolved from a hardware-first vendor-centered approach to a software-centered approach where portable operating systems and applications written in C could run on any hardware. This is not the ideal book to learn C programming because the 1978 edition does not reflect the modern C language. Using an obsolete book gives us an opportunity to take students back in time and understand how the C language was evolving as it laid the groundwork for a future with portable applications.

Hello, welcome to Chapter 3. I'm Charles Severance and I'm your instructor. Here in Chapter 3, again I'm just going to call your attention to a few of the unique things that might help you make more sense of the book. We're going to talk about semicolon use, how it's started in C and is used across multiple languages; how `else if` is a little different across languages; the `switch` statement—a bit of motivation; the `switch` statement is even in C; the comma operator/separator; and then this tendency towards excessive succinctness or brevity that is pretty common in C programming. There's such a value in making things really, really short, and that makes it kind of different.

I love semicolon-based languages, and we have a whole bunch of semicolon-based languages that we've learned and are going to learn. Certainly, 1978 C programming language with its non-syntactically important spacing—the key to C is that the semicolon is a terminator and every statement must be terminated by a semicolon. So we say:

```c
x = x + 1;
```

and:

```c
x = x / 2;
```

and that's the idea. The `printf` ends in a semicolon. You may or may not know that in Python, you're allowed to have semicolons; they're pretty much optional. Like on the `print(x)`, that semicolon does not need to be there, but it is a separator, not a terminator. You can think of `print(x);` as one statement followed by a separator followed by an empty statement which does nothing. But the interesting thing is you can put more than one statement on one line by using a separator. So there I say `x = x + 1; x = x / 2;`—I don't have to indent that; it's two lines in the same block of code, and that's legal. Most of the time, people choose not to use semicolon. The other thing about that is that shell scripting, which is sort of the Linux automation, treats it as a separator, and so that sort of looks a bit like shell scripting to have multiple statements on the same line separated by semicolons.

In Java, it tends to follow the C pattern where it's a terminator. I tend to like it as a terminator; I don't like the idea that you can leave it off the way JavaScript does. You see it's on two assignment statements and the `System.out.println` in Java. In PHP, PHP follows C very closely, and so it is a terminator there as well. That feels natural. The good news is if it's a separator like in JavaScript, the `x = x / 2` does not need to be terminated because the closed curly brace is going to terminate that. The `console.log();` semicolon is optional. When I tend to write JavaScript, I tend to put semicolons everywhere; when I tend to write Python, I put semicolons nowhere; and then in PHP, C, and Java, I tend to put semicolons everywhere even though sometimes there are things you can leave out.

Another thing that is very, very subtle is the notion of `else if`. C predates Python, and C in this book shows `else if` as two separate words—there's an `else` keyword and an `if` keyword. You say `else if (expression) statement` and `else if (expression) statement` and `else` for the one where none of those expressions are true. If you look at Python, it looks almost identical: it says `if expression:`, `elif expression:`, `elif expression:`, and `else`. The key is that `elif` is a separate language construct in Python, and I think it's actually really beautiful and elegant. The key is that this `else if`—while I can think of it in C as indented incorrectly—you can look at it as the very first `if` has an `if` and an `else`, and everything from the second `if` on down is really part of that `else`. If you look to the right, you see the curly braces with the indentation explicit—it's exactly the same thing. But what you're going to see is that if you were going to truly correctly indent an `if-else if-else if-else` in C, you would indent it the way it's shown on the right side. It is very rare that you would see any C programmer do all the indentation the technically right way, but I just want to call your attention to it that it's different than `elif`. `elif` is its own language element that is not a deeper nesting. If you were to nest it, you see on the right-hand side I've got three closed curly braces. The `elif` I think is a really elegant addition that Python has added.

The `switch` statement—I think that the reason that the authors put the `switch` statement into C is there was a time where we would write code in assembly language using what we call a jump table, where you take sort of the number, maybe mask it so it's only from 0 through 16, and then look up a series of addresses and jump through a jump table. The computed `GOTO` was the way in Fortran of expressing a jump table, but in Fortran it was just a mess—you got these labels and columns 1 through 6, and the `CONTINUE` statement doesn't work like the `continue` in C and C-like languages, and you had to have these `GOTO`s to get out of the `switch` statement. If you think about it from an assembly language perspective, it's not that hard to build the computed `GOTO` with a little tiny jump table. To some degree, whether or not we have to use a jump table in modern C, it's really, really rare where you have to use a jump table; we just would do a few repeating `else if`s and it's just fine. Back then, a few extra statements might have bothered something if you were going to do it a million times a minute or something. The `switch` statement is much prettier. You do have to put the `break` statements in there; you can nest the cases; you have the stacked cases and then there's a default case. If I compare the C `switch` statement with the Fortran computed `GOTO`, I want to say that the C `switch` statement was pretty much a lot more elegant, a lot easier to use, a lot easier to understand. Because assembly language programmers of the time did think in terms of jump tables, if a high-level language didn't have a way to express a jump table in that language, then we would kind of think of it as missing. But frankly, in your programming, I'm not sure I've written a `switch` statement—because Java has a `switch` statement too—I probably haven't written a `switch` statement in over 20 years, and maybe more. I like the fact that it improved on Fortran, but that doesn't mean that you should use it.

The comma operator or comma separator—it's like a light version of the semicolon. Most people almost never use it, and the only place we use it is when it is idiomatic where in a `for` statement, because we're already using semicolon to separate the start before the loop, the loop test, and then the loop increment per iteration—we're using semicolon for that. If we want to do like two statements, we go like `i = 0, j = strlen(s) - 1` with a comma in between to say do these two things before the loop starts, and then at the end you say `i++, j--`—that says do these two things at the end of each loop. I only see it in idiomatic situations. Just think of it as like we couldn't use a semicolon here; it functions exactly like a semicolon although the syntax already has a semicolon. It's actually a pretty clever way to say I want to put two statements in here. You could maybe put curly braces in there or something, but I thought the comma was a pretty cool thing.

Another problem is that there was just this notion that we as assembly language programmers could do things like be smart and leave some value in a register and then check the register a couple of different ways, and that would lead to really succinct fast code—hand-tuned code where you might have to look at it to figure out what it's doing, but then you realize, "Well, I got it in six statements rather than 12 statements." 12 statements might have made more sense, but the six statements were really fast. In the early days, in the early '70s, they were changing their compilers so fast and changing their hardware so fast that they really didn't build super-great optimizing compilers. They would look at the source code that came out of the compiler and think, "I could do better than that." There was a lot of comparison of the source code between what the C compiler generated and whatever. They found over time that if they would kind of use these tricks, that told the compiler to take `c = getchar()` and leave the `c` in a register and compare it to a space, and then compare it again to a newline, and compare it again to a tab—we would think, "I can see how that would run in assembly language, and I can hope that the compiler would generate assembly language that would make me happy." Another pattern you see in this is the `for` thing where all the work's been done in the loop test; it's a `while` loop—that whole big expression is just a test to know when it's done, but it's actually reading the data, comparing it three times, storing it in a variable. When that's all done, there's nothing to do in the loop, and that's why you say `;`. You'll see a lot of those things, especially when you're doing string stuff where you're sort of zooming through an array and you did it all in the `for` loop and you don't really have anything to do in the `for` loop. Again, we're thinking in the early days of how this is going to translate into assembly language, and so you're trying to make that loop really, really small. It's amazing how often they looked at the resulting assembly language in a non-optimizing compiler situation and then wondered if the compiler could have done better.

That gets us going in this chapter. We talked about the semicolon, we talked about the `switch` statement, the `if` subtle syntax difference between Python and C, the comma, and just get used to the notion that it's obtuse code. Please don't write obtuse code these days; the optimizers are so great. Don't write obtuse code, but don't be too upset as you read the textbook and see obtuse code.

Welcome to C Programming for Everybody. My name is Charles Severance, and this is my reading of the 1978 C programming book written by Brian Kernighan and Dennis Ritchie. At times, I add my own interpretation of the material from a historical perspective.

## Chapter 3: Control Flow

The control flow statements of a language specify the order in which the computations are done. We have already met the most common control flow constructions of C in earlier examples. Here we will complete the set and be more precise about the ones discussed above.

### 3.1 Statements and Blocks

An expression such as `x = 0` or `i++` or `printf(...)` becomes a statement when it is followed by a semicolon, as in:

```c
x = 0;
i++;
printf(...);
```

In C, the semicolon is a statement terminator rather than a separator as it is in ALGOL-like languages. The braces `{` and `}` are used to group declarations and statements together into a compound statement or block, so that they are syntactically equivalent to a single statement. The braces that actually surround the statements of a function are one obvious example. Braces around multiple statements after an `if`, `else`, `while`, or `for`—or another—variables can actually be declared inside any block. We will talk about this in Chapter 4. There is never a semicolon after the right curly brace that ends a block.

"Ah, semicolon, how do I love thee? Let me count the ways." —Quote by Dr. Chuck, with homage to Elizabeth Barrett Browning. The humble semicolon is why spacing and line ends do not matter in C and C-like languages. It means that we as programmers can focus all of our whitespace and line ends on communicating our intent to humans. This freedom is not an excuse to write obtuse code or dense code—for example, see the Obfuscated Perl Contest—but instead freedom to describe what we mean or use spacing to help us understand or maintain our code.

We can take a quick look at how a few other C-like languages that came after C treat the semicolon. Java is just like C in that the semicolon terminates statements. Python treats the semicolon as a separator like ALGOL, allowing more than one statement on a single line, but since Python treats the end of a line as a statement separator, you generally never use semicolon in Python. But for people like me who automatically add a semicolon when typing code too fast, at least Python ignores the few semicolons I mistakenly add to my code out of habit. JavaScript treats the semicolon as a separator, but since JavaScript ignores the end of line (it's treated as whitespace), semicolons are required when a block of code consists of more than one statement. When I write JavaScript, I meticulously include semicolons at the end of all statements because any good programmer can write C in any language.

### 3.2 `if-else`

The `if-else` statement is used to make decisions. Formally, the syntax is:

```c
if (expression)
    statement1
else
    statement2
```

where the `else` part is optional. The expression in parentheses is evaluated; if it evaluates to true (that is, the expression has a non-zero value), `statement1` is done. If it is false (the expression is zero) and there's an `else` part, `statement2` is executed instead.

Since an `if` simply tests the numeric value of the expression, certain coding shortcuts are possible. The most obvious is writing:

```c
if (expression)
```

instead of:

```c
if (expression != 0)
```

Sometimes this is natural and clear; other times it's cryptic.

Because the `else` part of an `if-else` is optional, there is an ambiguity when an `else` is omitted from a nested `if` sequence. This is resolved the usual way: the `else` is associated with the closest previous `else`-less `if`. For example:

```c
if (n > 0)
    if (a > b)
        z = a;
    else
        z = b;
```

The `else` with the `z = b` goes with the inner `if`, as we have shown by the indentation in the above example. If that's not what you want, braces must be used to force the proper association:

```c
if (n > 0) {
    if (a > b)
        z = a;
} else
    z = b;
```

This ambiguity is especially pernicious in situations like:

```c
if (n > 0)
    for (i = 0; i < n; i++)
        if (s[i] > 0) {
            printf("...");
            return(i);
        }
    else   /* WRONG */
        printf("error - n is zero\n");
```

The indentation in the above example shows unequivocally what you want, but the compiler does not get the message and associates the `else` with the inner `if`. This bug can be very hard to find. By the way, notice that there is a semicolon after `z = a` in:

```c
if (a > b)
    z = a;
else
    z = b;
```

That is because grammatically a statement follows the `if`, and an expression like `z = a` is always terminated by a semicolon.

### 3.3 `else-if`

The construction:

```c
if (expression)
    statement
else if (expression)
    statement
else if (expression)
    statement
else
    statement
```

occurs so often that it is worth a brief separate discussion. This sequence of `if`s is the most general way of writing a multi-way decision. The expressions are evaluated in order; if any expression is true, the statement associated with it is executed, and this terminates the whole chain. The code for each statement is either a single statement or a group of statements in braces. The last `else` handles the "none of the above" or default case where none of the other conditions was satisfied. Sometimes there is no explicit action for the default; in that case, the trailing `else` statement can be omitted, or it may be used for error checking to catch an "impossible" condition.

To illustrate a three-way decision, here is a binary search function that decides if a particular value `x` occurs in the sorted array `v`. The elements of `v` must be in increasing order. The function returns the position (a number between 0 and `n-1`) if `x` occurs in `v`, and -1 if not. This sample code is on page 54—it is the first example on page 54 in the book:

```c
binary(x, v, n)
int x, v[], n;
{
    int low, high, mid;

    low = 0;
    high = n - 1;
    while (low <= high) {
        mid = (low + high) / 2;
        if (x < v[mid])
            high = mid - 1;
        else if (x > v[mid])
            low = mid + 1;
        else    /* found match */
            return(mid);
    }
    return(-1);
}
```

The fundamental decision in this code is whether `x` is less than, greater than, or equal to the middle element `v[mid]` at each step; this is a natural for `else-if`.

I would note that in the above examples, the `else` and the `if` in C are two language constructs that are just being used idiomatically to construct a multi-way branch or `else-if` pattern, with indentation that captures the idiom. If we are pedantic about the indentation of the above sequence, we would be separating the `else` and `if` and indenting each succeeding block further as follows (with brackets added for clarity):

```c
if (expression) {
    statement
} else {
    if (expression) {
        statement
    } else {
        if (expression) {
            statement
        } else {
            statement
        }
    }
}
```

Java and JavaScript keep the `else` and `if` as separate language elements and document their idiomatic usage and indentation just like C. But in Python, `elif` is a single keyword and a new language construct that achieves the same idiom as shown below:

```python
if expression:
    block
elif expression:
    block
elif expression:
    block
else:
    block
```

The C, Java, JavaScript, and Python idioms thankfully look the same when the idiomatic indentation is used. Even Fortran 77 supports the `ELSEIF` construct to implement multi-way logic.

### 3.4 `switch`

The `switch` statement is a special multi-way decision maker that tests whether an expression matches one of a number of constant values and branches accordingly. In Chapter 1, we wrote a program to count the occurrences of each digit, whitespace, and all other characters using a sequence of `if-else if-else`. Here's the same program with a `switch`. This is the first example program on page 55:

```c
#include <stdio.h>

main()
{
    int c, i, nwhite, nother, ndigit[10];

    nwhite = nother = 0;
    for (i = 0; i < 10; i++)
        ndigit[i] = 0;
    while ((c = getchar()) != EOF) {
        switch (c) {
            case '0': case '1': case '2': case '3': case '4':
            case '5': case '6': case '7': case '8': case '9':
                ndigit[c-'0']++;
                break;
            case ' ':
            case '\n':
            case '\t':
                nwhite++;
                break;
            default:
                nother++;
                break;
        }
    }
    printf("digits =");
    for (i = 0; i < 10; i++)
        printf(" %d", ndigit[i]);
    printf(", whitespace = %d, other = %d\n", nwhite, nother);
}
```

The `switch` statement evaluates the integer expression in parentheses (in this case, the character `c`) and compares its value simultaneously to all the cases. Each case must be labeled by an integer or character constant or constant expression. If a case matches the expression value, execution starts at that case. The case labeled `default` is executed if none of the other cases is satisfied; `default` is optional; if it isn't there and none of the cases matches, no action at all takes place. Cases and `default` can occur in any order; cases must all be different.

The `break` statement causes an immediate exit from the `switch`. Because the cases serve as labels, after the code for one case is done, execution falls through to the next unless you take explicit action to escape. `break` and `return` are the most common ways to leave a `switch`. A `break` statement can be used to force an immediate exit from a `while`, `for`, and `do` loops as well, as will be discussed later in this chapter.

Falling through the cases is a mixed blessing. On the positive side, it allows multiple cases for a single action (as with blank, tab, or newline in this example). But it also implies that normally each case must end with a `break` to prevent falling through to the next. Falling through from one case to another is not robust, being prone to disintegration when the program is modified. With the exception of multiple labels for a single computation, fall-throughs should be used sparingly. As a matter of good form, put a `break` after the last case (in this case `default`), although it's logically unnecessary; when another case gets added at the end, this bit of defensive programming will save you.

The `switch` statement—what is there to say? I think that the `switch` statement was added to C to compete with the earlier Fortran computed `GOTO` statement, or just to keep low-level assembly language programmers from switching into assembly language to implement the concept of a branch table. The authors spend most of the previous section apologizing for the `switch` statement, so you should perhaps take this as a hint and never use it. There are very few situations where a branch table outperforms a series of `if-then-else` checks, and those are likely deep in a library or operating system code. Programmers should only use `switch` if they understand what a branch table is and why a branch table is more efficient for the particular bit of a program they're writing; otherwise, just use `else if` and do the readers of your code a favor.

### 3.5 Loops: `while` and `for`

We have already encountered the `while` and `for` loops. In:

```c
while (expression)
    statement
```

the expression is evaluated; if it is non-zero, the statement is executed and the expression is re-evaluated. This cycle continues until the expression becomes zero, at which point execution resumes after the statement.

The `for` statement:

```c
for (expression1; expression2; expression3)
    statement
```

is equivalent to:

```c
expression1;
while (expression2) {
    statement;
    expression3;
}
```

Grammatically, the three components of the `for` are expressions. Most commonly, expression1 and expression3 are assignments or function calls, and expression2 is a relational expression. Any of the three parts can be omitted, although the semicolons must remain. If expression1 or expression3 is left out, it is simply dropped from the expansion. If the test expression2 is not present, it is taken as permanently true, so:

```c
for (;;) { ... }
```

is an infinite loop, presumably to be broken by some other means such as a `break` or a `return`.

Whether to use `while` or `for` is largely a matter of taste. For example, in the code:

```c
while ((c = getchar()) == ' ' || c == '\n' || c == '\t')
    ;   /* skip whitespace */
```

there is no initialization or reinitialization, so a `while` seems more natural. The `for` is clearly superior when there is simple initialization and reinitialization, since it keeps the loop control statements close together and visible at the top of the loop. This is most obvious in:

```c
for (i = 0; i < n; i++)
```

which is the C idiom for processing the first `n` elements of an array—the analog of a Fortran or PL/I `DO` loop. The analogy is not perfect, however, since the limits of a `for` loop can be altered within the loop, and the controlling variable `i` retains its value when the loop terminates for any reason.

Because the components of the `for` are arbitrary expressions, `for` loops are not restricted to arithmetic progressions. Nonetheless, it is bad style to force unrelated computations into a `for`; it is best reserved for loop control operations.

As a larger example, here is another version of the `atoi` function for converting a string to its numeric equivalent. This one is more general; it copes with optional leading whitespace and an optional plus or minus sign. Chapter 4 shows `atof`, which does the same conversion for floating-point numbers. The basic structure of the program reflects the form of the input: skip whitespace if any; get the sign if any; get the integer part and convert it. Each step does its part and leaves a clean slate for the next. The whole process terminates on the first character that would not be part of a number. This is the first example on page 58 of the textbook:

```c
atoi(s)
char s[];
{
    int i, n, sign;

    for (i = 0; s[i] == ' ' || s[i] == '\n' || s[i] == '\t'; i++)
        ;   /* skip whitespace */
    sign = 1;
    if (s[i] == '+' || s[i] == '-')
        sign = (s[i++] == '+') ? 1 : -1;
    for (n = 0; s[i] >= '0' && s[i] <= '9'; i++)
        n = 10 * n + s[i] - '0';
    return(sign * n);
}
```

The advantages of keeping loop controls centralized are even more obvious when there are several nested loops. The following function is a shell sort for sorting an array of integers. The basic idea of the shell sort is that in early stages, far-apart elements are compared rather than adjacent ones as in simple interchange sorts; this tends to eliminate large amounts of disorder quickly, so later stages have less work to do. The interval between the compared elements is gradually decreased to one, at which point the sort becomes an effectively adjacent interchange method. This sample code is the second example on page 58 of the textbook:

```c
shell(v, n)
int v[], n;
{
    int gap, i, j, temp;

    for (gap = n/2; gap > 0; gap /= 2)
        for (i = gap; i < n; i++)
            for (j = i - gap; j >= 0 && v[j] > v[j+gap]; j -= gap) {
                temp = v[j];
                v[j] = v[j+gap];
                v[j+gap] = temp;
            }
}
```

There are three nested loops. The outermost loop controls the gap between the compared elements, shrinking it from `n/2` by a factor of two each pass until it becomes zero. The middle loop compares each pair of elements that is separated by `gap`. The innermost loop reverses any elements that are out of order. Since `gap` is eventually reduced to one, all elements are eventually ordered correctly. Note that the generality of the `for` makes the outer loop fit the same form as the others, even though it is not an arithmetic progression.

One final C operator is the comma `,`, which most often finds use in the `for` statement. A pair of expressions separated by a comma is evaluated left to right, and the type and value of the result are the type and value of the right operand. Thus in a `for` statement, it is possible to place multiple expressions in the various parts, for example to process two parallel indices. This is illustrated in the function `reverse`, which reverses the string in place. This code is from page 59 of the textbook and it is the first example on page 59:

```c
#include <string.h>

reverse(s)
char s[];
{
    int c, i, j;

    for (i = 0, j = strlen(s) - 1; i < j; i++, j--) {
        c = s[i];
        s[i] = s[j];
        s[j] = c;
    }
}
```

The commas that separate function arguments, variable declarations, etc. are not comma operators and do not guarantee left-to-right evaluation.

### 3.6 Loops: `do-while`

The `while` and `for` loops share the desirable attribute of testing the termination condition at the top rather than at the bottom, as we discussed in Chapter 1. The third loop in C, the `do-while`, tests at the bottom after making each pass through the loop body; the body is always executed at least once. The syntax is:

```c
do
    statement
while (expression);
```

The statement is executed, then the expression is evaluated; if it is true, the statement is evaluated again, and so on. If the expression becomes false, the loop terminates. As might be expected, `do-while` is much less used than `while` and `for`, accounting perhaps 5% of all loops. Nonetheless, it is from time to time valuable, as in the function `itoa` which converts a number to a character string (the inverse of `atoi`). The job is slightly more complicated than it might be thought at first, because the easy methods of generating the digits generate them in the wrong order. We've chosen to generate the string backwards and then reverse it. This is the first sample code on page 61 of the textbook:

```c
itoa(n, s)
char s[];
int n;
{
    int i, sign;

    if ((sign = n) < 0)   /* record sign */
        n = -n;           /* make n positive */
    i = 0;
    do {   /* generate digits in reverse order */
        s[i++] = n % 10 + '0';
    } while ((n /= 10) > 0);
    if (sign < 0)
        s[i++] = '-';
    s[i] = '\0';
    reverse(s);
}
```

The `do-while` is necessary (or at least convenient) since at least one character must be installed in the array `s` regardless of the value of `n`. We have also used braces around the single statement that makes up the body of the `do-while`, even though they are unnecessary, so the hasty reader will not mistake the `while` part for the beginning of a `while` loop.

I would note that it's important for any language to provide top-tested loops and bottom-tested loops, but don't feel bad if you write code for years and never feel like a bottom-tested loop is the right way to solve a problem you're facing. It is usually rare to write a loop that you insist will run once regardless of its input data.

### 3.7 `break`

It is sometimes convenient to be able to control loop exits other than by testing at the top or the bottom. The `break` statement provides an early exit from a `for`, `while`, or `do`, just as it does from the `switch` statement. A `break` statement causes the innermost enclosing loop or `switch` to be exited immediately.

The following program removes trailing blanks, tabs, and newlines from the end of each line of input, using a `break` to exit from a loop when the most character is non-blank/tab/newline is found. This example code is on page 61 of the textbook and it is the first example on that page:

```c
#include <stdio.h>
#define MAXLINE 1000

main()
{
    int n;
    char line[MAXLINE];

    while ((n = get_line(line, MAXLINE)) > 0) {
        while (--n >= 0)
            if (line[n] != ' ' && line[n] != '\t' && line[n] != '\n')
                break;
        line[n+1] = '\0';
        printf("%s\n", line);
    }
}
```

`get_line` returns the length of the line. The inner `while` loop starts at the last character of line (recall that `--n` decrements `n` before using the value) and scans backwards looking for the first character that is not a blank, tab, or newline. The loop is broken when one is found, or when `n` becomes negative (that is, when the entire line has been scanned). You should verify that this is the correct behavior even when the line contains only whitespace characters.

An alternative to `break` is to put the testing in the loop itself:

```c
while ((n = get_line(line, MAXLINE)) > 0) {
    while (--n >= 0 && (line[n] == ' ' || line[n] == '\t' || line[n] == '\n'))
        ;
    /* ... */
}
```

This is inferior to the previous version because the test is harder to understand. Tests which require a mixture of `&&`, `||`, and parentheses should generally be avoided.

### 3.8 `continue`

The `continue` statement is related to `break` but less often used. It causes the next iteration of the enclosing loop (`for`, `while`, or `do`) to begin. In the `while` and `do`, this means that the test part is executed immediately; in the `for`, control passes to the reinitialization step. By the way, `continue` applies only to loops, not to `switch`. A `continue` inside a `switch` statement inside of a loop causes the next loop iteration.

As an example, this fragment processes only positive elements in the array `a`; negative values are skipped:

```c
for (i = 0; i < n; i++) {
    if (a[i] < 0)   /* skip negative elements */
        continue;
    /* ... rest of the body ... */
}
```

The `continue` statement is often used when the part of the loop that follows is complicated, so that reversing a test and indenting another level would nest the program too deeply.

It's time for a bit of an aside. Now that we have seen the `break` and `continue` language structures in C (that also have made it into C-like languages) and learned about middle-tested loops, it is time to revisit the structured programming debate and the need for priming operations when a program must process all data until it finishes and still handle the "there is no data at all" situation.

In the previous chapter, the authors somewhat skirted the issue by using a top-tested `while` loop and a side-effect statement with residual value that was compared to `EOF` to decide when to exit the loop:

```c
int c;
while ((c = getchar()) != EOF) {
    /* process your data */
}
```

And just for fun, now that we do know about the `for` loop, let's rewrite this loop as a `for` loop to make sure we really understand how `for` loops work:

```c
int c;
for (c = getchar(); c != EOF; c = getchar()) {
    /* process your data */
}
```

For the `for` loop now, you will almost never see a read-all-characters-until-EOF written this way because it is not the way K&R told us. K&R told us to use a `while` loop for this. But the `for` formulation is probably clearer to many than the `while` formulation, especially to a reader who's not familiar with the assignment side-effect idiom commonly used in C. In particular, the `for` formulation does not require that the assignment statement has a residual value of the value that was assigned. The first part of the `for` is a priming read; the second part is a top-tested exit criteria that works both for no data and after all data has been read and processed; and the third part is done at the bottom of the loop to advance to the next character or encounter `EOF` before going back to the top and doing the loop test. The call to `getchar` is done twice in the `for` formulation of the read-all-available-data loop, and while we don't like to repeat ourselves in code, it is a small and obvious bit of code; perhaps this code is more clear with a bit of repetition.

With all this background, you can take this page of the document and sit down with a friend at a coffee shop and debate as long as you like about which is the better formulation for the read-all-available-data loop. But if at that coffee shop you ask Dr. Chuck's opinion, neither of these is ideal because in the real world we build data-oriented loops that usually do a lot more than get one character from standard input. My formulation of a data loop will upset the structured programming purists and probably upset Kernighan and Ritchie as well, but I write code in the real world. Here is my version:

```c
int c;
while (1) {
    c = getchar();
    if (c == EOF) break;
    /* process your data */
}
```

And if I wanted to skip blanks and newlines, I could use both `break` and `continue`, further angering the structured programming purists:

```c
int c;
while (1) {
    c = getchar();
    if (c == EOF) break;
    if (c == ' ' || c == '\n') continue;
    /* process your data */
}
```

I use this middle-tested approach because usually the data I am processing is coming from a more complex source than the keyboard, and I don't want a function with two to three parameters stuck inside of a side-effect statement in a `while` test. Also, sometimes you want to exit the loop not just based on the return value from the function but instead based on the complex structure that came back from the function itself. As these data processing loops get more complex, the middle-tested loop is a tried-and-true pattern. Even Kernighan and Ritchie point out its benefits above. And with that, I have now triggered endless coffee shop conversations about the best way to write a data handling loop.

### 3.9 `goto` and Labels

C provides the infinitely abuse-able `goto` statement and labels to branch to. The `goto` is never necessary, and in practice it is almost always easy to write code without it. We have not used `goto` in this book. Nevertheless, we will suggest a few situations where `goto`s might find a place. The most common use is to abandon processing in some deeply nested structure, such as breaking out of two loops at once. The `break` statement cannot be used directly since it leaves only the innermost loop. Thus:

```c
for (...) {
    for (...) {
        ...
        if (disaster)
            goto error;
    }
}
...
error:
    /* clean up the mess */
```

This organization is handy if the error handling code is non-trivial and if errors can occur in several places. A label has the same form as a variable name and is followed by a colon. It can be attached to any statement in the same function as the `goto`.

Another example: consider the possibility of finding the first negative element in a two-dimensional array. Multi-dimensional arrays are discussed in Chapter 5. One possibility is:

```c
for (i = 0; i < n; i++)
    for (j = 0; j < m; j++)
        if (v[i][j] < 0)
            goto found;
/* ... not found ... */
found:
    /* ... found it ... */
```

A code involving a `goto` can always be written without one, though perhaps at the price of somewhat repeated tests or an extra variable. For example, the array search becomes:

```c
found = 0;
for (i = 0; i < n && !found; i++)
    for (j = 0; j < m && !found; j++)
        found = v[i][j] < 0;
if (found)
    /* ... found it ... */
else
    /* ... not found ... */
```

Although we are not dogmatic about the matter, it does seem that `goto` statements should be used sparingly, if at all.

I would add, before we leave control flow, that I agree with structured programming experts as well as Kernighan and Ritchie in that the `goto` is universally a bad idea. There are a lot of little details that make them a real problem—things like how the stack works in function calls and how code blocks happen and patching the stack up correctly when a `goto` happens in the middle of a deeply nested mess. You might be tempted to use a `goto` when you want to exit multiple nested loops in a single statement; `break` can only exit the innermost loop. The authors use this example above but are quite lukewarm when describing it as a use of `goto`. Usually if your problem is that complex, putting things in a function and using `return` or adding a few `if` statements is a better choice. The Dr. Chuck middle-tested loop data processing solves this because the loop is always the innermost loop. Also, as new languages were built, the concept of exceptions became part of language design and was a far more elegant solution to a path of some deeply nested code that just needs to get out. So most of the time when you think a `goto` might be a good idea, you should lean towards a `throw`/`catch` pattern to make your intention clear. It is one of the reasons why we prefer languages like Java or Python over C when writing general-purpose code.

This work is based on the 1978 C programming book written by Brian W. Kernighan and Dennis M. Ritchie. Their book is copyright All Rights Reserved by AT&T but is used in this work under fair use because of the book's historical and scholarly significance, its lack of availability, and the lack of an accessible version of the book. The book is augmented in places to help understand its right place in a historical context amidst the major changes of the 1970s and 1980s as computer science evolved from a hardware-first vendor-centered approach to a software-centered approach where portable operating systems and applications written in C could run on any hardware. This is not the ideal book to learn C programming because the 1978 edition does not reflect the modern C language. Using an obsolete book gives us an opportunity to take students back in time and understand how the C language was evolving as it laid the groundwork for a future with portable applications.

Welcome to Chapter 4: Functions and Program Structure. In this chapter, we're going to start digging a little deeper. Part of the goal of this course is to get you to the point where we can talk about how things really work. Eventually, in the next course, we'll even go down to hardware, architecture, and gates. It's time to start opening things up and looking at how things work, and this is a good time to do so. The big thing we're going to learn among other things is the concept of a stack, how pass-by-reference works, how pass-by-value and pass-by-reference work, a little bit about recursion—recursion is a thing that I worry about a lot—well, we'll get there—and pre-processors. These are all things where we're really not just talking about how functions work but how functions are implemented and how that affects how they work.

The first thing I want to talk to you about is a really nifty computer science concept called a stack. A stack is a data structure that we use and it has a couple of attributes. The idea of a stack is we start with an empty stack and we put things on the stack, and then we take things off—we take them off the last thing we put on is the first thing we get off. They go up and they go down. You can push things onto them and take things off of them. We can approximate this with a Python list. We start with an empty list, we append the string "one" to it, and the stack has a "one" on it—it's kind of growing up from the bottom and it's going to shrink from the top. Then we append a "two" to it, and now our stack is "one" and "two"—the bottom thing in the stack is "one" and the top one is "two". Then we append a "three" to it and we have "one", "two", "three" on the stack. At that point, we pop: `pop` says give me the most recent pushed thing and then take it off. So we pop off "three" and the stack is "one" and "two" again. This is also known as a last-in-first-out (LIFO) queue. A queue is like a line of things, and so the last thing in is the first thing you get out. That's a stack, and we're going to use stacks in function calls.

Historically, when we talk about call by value and call by reference, we basically say that call by value means that somehow this value—like in the main program with a variable with a value of 42—ends up being copied into the function, and the parameter `op` is got a copy of the 42. It's not the original variable; it's the copy of 42. So 42 gets passed in the function, and `op` is a copy of 42. Then inside the function, we can subtract 10 from it and we can see that. But when we get back in the main function, we see that the variable is unchanged, and it's like we built a little wall around the function and nothing inside the function happens to the outside world. That's a great oversimplification of call by value. Of course, call by reference means the stuff in the function can affect the outside of the function.

Let's talk a little bit about how a stack is used to accomplish this. Just to use some terminology, C calls these variables that are allocated inside the function before the function starts as the automatic variables. Frankly, `int ma = 42;` in `main` is an automatic variable inside `main`, because `main` is a function inside a C program that happens to be the one that starts everything out. If we get to the point where it says `int ma = 42;` and then it prints `ma` being 42, at that point on the stack, the C runtime has allocated one integer and we've assigned 42 to it. That's what the stack looks like at that first `printf` statement in `main`. Then we call the function `one` and pass `ma` in. This is where the C runtime library—before everything starts out in the function `one`—allocates what's called a stack frame. A stack frame includes the parameters and the automatic variables that are inside of that function. In this case, we're going to get two variables: we're going to get `op` as an integer and `tn` as an integer. Before the program starts up, the value 42 is copied from `ma` into `op`, and so the stack frame is the context in which that function operates. When it first starts, you see that `op` has 42; you also see we have two copies of the number 42—we have a parameter `op` and then we have the automatic variable `tn`. Then the next line runs, and at that point `op` is changed: `op = op - tn` and `op` becomes 32. You'll notice that on the stack beyond the stack frame—the stack frame is our current execution of the function `one`—beyond the stack frame, the 42 is still there. We can't see it because we're in the function right now and we're only seeing the top part of the stack; we're not seeing the part of the stack that belongs to the main program. That's where it prints out 32—32 in the function says `op` is 32, and that's fine. Then we `return`, and that's when the C runtime removes the stack frame, pops those things off the stack. It remembers how much it put on and it pops all the stuff off the stack that it put on, and then it basically comes back into `main` and the stack frame for the main program has one variable in it, and it's `ma` and it has 42. That's because `one` operated in its stack frame, and now the main program is back to operating in the same stack frame. You can almost think of this as like `one` never happened—from `main`'s perspective, it had some variables, `one` ran and a stack frame was created, some of the main data was copied into the `one` stack frame, `one` operated in its stack frame, and then the stack frame went away right before `one` or right at the moment that `one` returned. The return value ends up in the stack frame too—I just haven't shown you that—and these don't send return values; the return value comes back from the stack frame. But you can see how `main` started with a stack with one variable on it, and then `one` ran and all that stuff happened, and then it kind of was undone. That's where the changed variable just kind of went away, and so the stack is as if nothing ever happened except it went up and then it went back down.

Now one thing we notice—and in Python we see this too—you say "everything is called by value" which implies a copy, except for things like certain objects and calling methods on objects. But if you look at this function `zap` and we pass in `x`, and `x` starts out as "original", and then we call the `zap` function and we pass it in, and it's got the "original", then it gets changed inside the `zap` function and that change prints out, but then when it comes back it is back to the original. So `x` is back to the original in the main code. You might say, "Oh, that looks right," and that's actually quite intuitive. Python has made it so a call-by-value inside of this `int` call-by-value to the `zap` function happened, meaning that nothing changed outside of the `zap` function, and it was a call-by-value, not a call-by-reference. Now I'm not going to go into it—at least not right now—talking about why that really worked. It's less about call-by-value and call-by-reference and more about the fact that `y` is really a pointer to an object, and when `y = "changed"` executes inside of `zap`, the object pointer points to a different object, but then `x` never changed. Python has a slightly different runtime, but it leads to this notion that seems like a string variable in Python is call-by-value.

Now if we look at the similar but quite different code inside of C, we see the `main` has a character array `x` of unknown length which is "original", and that just unknown length means that—say it's eight characters plus a `\0`, which is nine characters—and it prints out kind of like a string: it's a character array with a terminator. Then we call `zap`, pass `x` in, and inside of `zap`, `zap` takes a character array as its parameter and it can print out the word "original" when it starts, and then it copies "changed" into it, and then it says at the end it's changed. But then we come back and back in the main program it got changed. So does that mean it was called by reference or what? The answer is sort of, and this is where it kind of helps. It turns out that when you are passing an array into a function in C, you're not actually passing the contents of the array. Most of the time we think of that 42 being copied—if it's an integer, if it's just like a scalar thing like a `float` or an `int` or a `char` or something, that's being copied. But when you have an array that could be gigantic, it doesn't actually copy in the whole array. When `x` is being passed into `zap` and being received as `y`, we're not actually passing the string because that could be a million characters for all we know. It's not like it makes an extra copy of a million characters; what it's doing is it's passing in the address of the start of the string—not on the stack but somewhere else (it could be on the stack somewhere, but it's not in the stack frame). The word "original" is not copied into the stack frame; the stack frame only includes a pointer or the address. `x` is the address of this letter 'O', and then `y` is also the address of the letter 'O'. That means when we're calling `strcpy`, we are overwriting those characters. Oh, and by the way, I carefully made sure that the string "changed" was shorter than the string "original", or my program could have blown up because this is C and arrays don't get bigger. Python strings get bigger, but arrays don't. In a couple more lectures, we will build a data structure where it's like a Python string and we can add to it, and you'll see that the code is very complex. A character array is very simple.

It's not exactly a pass-by-reference; it is a pass-by-location, and if you happen to misuse that location—meaning you write to that location—now this might have been in read-only memory and your program might have blown up, so you better be sure what you're doing when you start messing inside of a function with an array that's been passed to you. Sometimes you're supposed to; sometimes we tell you to write.

Another thing that you're going to see in this is the reference to `register` variables. This is another rather historical notion, and in my opinion it really had to do with convincing really skilled assembly language programmers that they could get the same performance out of C that they were used to getting inside assembly language. What are registers? When you have a central processing unit and you have memory, the data lives in the memory and the registers live in the central processing unit. Depending on the speed of things, a register might be 40 times faster than regular memory. If you could keep a variable like `i` in a loop, you could keep that in a register—that's faster. What we can do with saying `register int x;` is say, "Hey, by the way, the next few lines, `x` is a really important variable and I expect to use it a lot, so if you can possibly not store this in memory, please do so." That's why the only kind of weird thing about `register` is you can't get the memory address of a `register` variable. Now in modern compilers, we have runtime optimizers that are miraculous—they border on miraculous. Even the simplest of runtime optimizers that speed the code up at runtime are miraculous, and saying "this is a register" or "that's a register" might actually confuse things. All the `register` keyword does is say, "Hey, I am never going to ask you the address of this variable, so don't bother putting it in memory if you don't feel like it." It's probably not necessary, but I think it's kind of fascinating and fun to think about how early C developers were so deeply connected to their assembly language.

Recursion, recursion, recursion, recursion. When a function calls itself, it's called recursion. It's a powerful, beautiful concept. There are places when if you're given a tree-like structure like you parse some XML or something and you're reading through the XML, recursion is such a pretty way to write code. I'm about to show you a very simple recursion example that has two things: first, they're really inefficient and silly uses of recursion, and they mislead you as to why you should use recursion, and they misleadingly kind of tell you that recursion is great—let's use it for something it's not well used for. In this section, I'm not trying to show you what recursion is used for well; I'm more interested in giving you a really artificial, synthetic example to show how the call stack works and how recursion works with the call stack.

Here we have some tortured code—it is not pretty code. I'm writing code that if given a number like 3, adds up 1 + 2 + 3 and gives me 6. There are so many ways to do this; there's even a closed-form solution that doesn't even require a loop—that's called algebra. But we're going to use recursion. If you look at `int main`, I'm going to say `sum_up(3)`—that means sum up things 1, 2, 3. `sum_up` is being called from `main`, and then I've got the return value and I say `su`. You'll notice in the printout that `su` is the very last thing that comes out. If you walk through `sum_up`, you see that there is a parameter called `above`—that's coming from whoever's calling us. There's a parameter `below`, which is going to compute a value and send it down to the next copy of ourselves down. `sum` is the sum of the `above` value and the sum of the `below` values, and `r_val` is actually just coming back from the call to ourselves, and then `r_val` is adding those two things together. I do this in exceedingly slow motion with `printf` statements everywhere that just makes this look ugly, because really the only thing that matters is where it says `sum = sum_up(below);`—we're calling the same function again.

If you look at `main` and you see the `sum_up` call, that is going to create a stack frame. In that stack frame, it's going to have the 3 number—we're going to make an `above` variable, copy 3 into the `above` variable, and allocate `below`, `sum`, and `r_val`. Our stack frame is going to have four integers on it. Then the function starts working. The way recursion works is there's always got to be a time at which it stops. This is kind of like going down, down, down, and it has to work its way back up. If it goes down forever, that's called a stack overflow, and then your computer runs out of memory and your application blows up. You have to have a time at which the stack algorithm stops. We're saying if we're being told to sum up to 1 or less, we define the sum of that as 1, so we just return the sum of everything up to 1 as 1—that's our way of stopping the recursion at the bottom. What we do is we take `below` and we subtract one from it. If we're being called with 3, `below` becomes 2, and so you see that over in the lower stack frame `below` is 2, and we're about to go down deeper into the call tree. We're going to call `sum = sum_up(below);`. What happens now is we're passing 2 in to another stack frame, and so there's not really a copy of the code but there's another stack frame. Now we're calling `sum_up` with 2 as the parameter—that's our `below`. But then we see the stack frame, and now this is the stack frame that's kind of on the left-hand side there: `above` in this stack frame is 2, and execution begins and we subtract one from `below`; well, `above` is not less than one, so we subtract one and `below` becomes 1 (because it's 2 - 1). We're going to go down, so it says "down 1," which means it's going to again say `sum = sum_up(below);` and in this case `below` is 1, and so it makes another stack frame. There's a maximum of three calls here, and then it's going to work its way out. It calls another stack frame that's not shown on the right-hand side, and then it runs with 1 as `above`, and then `above` is less than or equal to 1, so it returns 1. That's why it says "in 1" and it doesn't say anything else. Then it's returned the value 1, so now the third stack frame comes off, and now we're in the other stack frame. `sum` is what the return value of the `sum_up` call was, so it says "back 1." Then it says `above`—now we're in the stack frame that's on the right-hand side—so `sum` is 1, `below` is 1, `above` is 2, and so we compute `r_val` which is 1 + 2 and that's 3, and we print that out. That's kind of where we're indicating, and then we return the 3. It returns `r_val` and it runs some more; it gets 3 back, then it adds the 3 to it and returns one more time, and the stack all pops up and eventually you get 6.

This is a foolish way to make this calculation—like most artificial recursion examples. The key thing here is just think about the stack frame: every time you call another stack frame happens, call in stack frame happens, and then when the return value happens, it goes back to that stack frame. The stack frame is a way of pausing execution at the moment, creating a new stack frame, executing in that stack frame, and if you need to have yet another stack frame—this idea of creating a stack frame with the parameters and automatic variables each time you call a function, copying the parameters into that stack frame, and then executing the function in that stack frame—we're not making extra copies of the function; we are just creating a new stack frame. That's the essence of recursion: the fact that you have a stack and each call makes a stack frame, and if you recursively call again you just make another stack frame. It's almost easier in my mind to think through how stack frames work than it is to think through how recursive code works.

Now I want to talk a little bit about the C preprocessor. It's the last thing of this chapter, and it's in some ways orthogonal to functions and program structure—it is part of program structure. I've talked a lot about how wonderfully the C compiler and eventually Unix solved so many problems of software source code portability and things like endianness and character arrays and masking and shifting not being necessary. Those were awesome, but the problem was is that C has always operated in an environment where the language has changed. In the early days, it wasn't standardized by '84; ANSI C came out, a lot of people used it outside its original creation, and so a lot of things got fixed in the first decade of C's use. The language evolved a lot, and a lot of the things that would make it evolve are things like integers went from 32 bits in some situations to 64 bits, and then you have to say, "Well, what is a `long`? Is `long` 64? Is `long` 32?" Because in some it started with `int` being 16 bits and `long` being 32, and then `long` with 64—well, for a while then `int`s were 32 and `long`s were 32, and then `int`s were 32 and `long`s were 64. And what would happen if `int`s were 64? It had to do with computer architecture—64 bits. Sometimes you would have a bit of code and you just knew you wanted a 32-bit thing, and you weren't sure if an `int` or a `long` or a `short` was going to give you 32. So you had to say, "You know, I really need different source code—like if I'm working on a PDP-11 I got one thing, and if I'm working on an Interdata 7/32 I want another thing, because really I want a 32-bit integer." Now there's actually `int32_t` in some of these things because you do need to know sometimes you're using a 32-bit integer.

Libraries changed, calling sequences changed—because again, as computers got bigger and bigger and memory got bigger and disk drives got bigger, you would be in a certain version of an operating system and the calls to reading files might be slightly different. It's not really that the source code was portable; it's that the calling sequences to libraries started to change. Hardware evolved, operating systems evolved. C started running on non-Unix because C originally started on Unix but then it quickly went to other operating systems because it was such a powerful concept. But sometimes in these other operating systems, things were just kind of different because they weren't working on Unix.

The preprocessor really was an effective way to patch your source code so that you could say, "Look, I wrote this source code 10 years ago and it worked on a PDP-11, and now I'm going to run this on an IBM 360 architecture, and I don't want to change that. There's a few changes I need to make that have nothing to do with what a `for` loop looks like, but it has to do with like what library I'm calling or what the return type for that library might be." The preprocessor allowed us to put variations in the source code. The preprocessor feels really weird because its syntax is very different—the preprocessor is kind of a line-oriented processor and has these `#` things, like `#ifdef`, `#define`, `#else`, `#endif`, and `#include`—that's even a preprocessor. What the preprocessor is is a source code to source code translator. It expands the include files and then it makes changes. In the top example where you see `#include <stdio.h>`, you can actually run `gcc -E` and say, "Just run the preprocessor and show me what comes out." You take 10-12 lines of code on the left and it puts out hundreds and hundreds of lines of code on the right. The biggest part is the fact that `#include <stdio.h>` is literally expanded, and then that is C code without the `#include`. That's the preprocessor.

Another example: I'm creating this `USE_LONG`—this is not really a variable, this is a compile-time variable. I'm going to create a new string called `INT_32`, and if `LONG` has been defined, I'm going to make `INT_32` be a `long`; else I'm going to make `INT_32` be an `int`. Again, this could be a thing where I'm compiling for different architectures and I want this variable `IP_ADDRESS` to be a 32-bit integer and I need it to work on different operating systems. In this case, because `USE_LONG` is not defined, `INT_32` as a string substitution—like a macro string substitution before the compiler even does anything—turns `INT_32` into `int`. That's what the five lines of `#ifdef` and all that stuff do: it says change this `INT_32` string in my source code into `int`. What we see on the right is really C code; what we see on the left is kind of C preprocessor plus C code. The preprocessor transforms source code to source code.

I was looking around at some old code that I happen to have grabbed and put into GitHub—some code from 1994 from X Mosaic 1.2. For those of you who took my Internet History, Technology, and Security course, you know that X Mosaic was the first web browser that was portable across multiple operating systems, and eventually Mosaic ended up on Unix systems with X Windows (that's why it's called X Mosaic), and it went to the Mac and went to the PC. It was really many Unixes, Mac, and PC. What we're seeing here on the right-hand side is actual source code from that which was written in like 1993-1994, and what you see is a bunch of `#ifdef`s and `#ifndef`s and some comments. There's an `#ifdef SOLARIS_BROKEN`—it has to do with where do we find the error messages on this across all these weird operating systems, because the way they put errors—sometimes they would use `extern` which are global variables defined inside the runtime, and we would just look at those variables; we would make a function call and it would write into these global variables, but then that global variable might be different. This is actually from some code that was HTTP in C—some early network connections. Now these days, we just do this stuff in like `import requests` in Python, but in those days, the C libraries for network connections were really different—meaning that they were just, you know, here comes the network, here's this language C—it's been around by '89, '91; the network was there and so we were building libraries, but then how each library worked in each operating system was a little wonky, and so they had to write different C code to compensate for the different operating systems that this C program (a web browser) would be running on. All these `#ifdef`s mean that one source code with a few predefined constants (compile-time constants) could then work on a wide range of operating systems. Yes, the C language itself is portable, but we also want to be portable over time, and so sometimes libraries change, operating systems change, and we want to be able to compensate for that. This is an important part of C. These days it's less important because a lot of the libraries have stabilized and they don't change quite so much. This code here would probably just be a bit of socket code, and the errors would come back the same way no matter what version. Like VMS is an operating system that doesn't exist anymore—think C, it doesn't exist anymore; NeXT doesn't exist anymore; Solaris doesn't exist anymore. These are all operating systems that don't even exist anymore, but this code was portable across all those things. Actually, I compiled all this and you can kind of take a look at it—I made a video where I resurrected this code, oh it's got to be eight or nine years ago, on a Macintosh (which is an evolved from NeXT). I don't know if I could get it to work again, but back then I got it to work on a Macintosh. I said "define it as NeXT" and so I compiled this C code and there was an X Windows library on Macintosh; I got the X Windows library, I got all this stuff working, and I told it "you're NeXT," and then I recompiled the C code and eventually something came up, and I made a video about it. Because I knew that it'd be very difficult to keep this thing working over time, but to go from 1994 to 2014 and recompile something 20 years later—that's still pretty impressive that that "NeXT" code would still work. Things like the VMS code, there's no VMS computers that I know of these days. It just shows that the idea of portability is—some of it is simple and elegant and was laid down in 1978, but then there are things outside the programming language that were evolving and still are evolving to this day. If you are doing C coding today or C++ coding today, you may be using things that start with `#` which are compiler directives rather than C code.

With that, dive into Chapter 4 and learn about functions.

Welcome to C Programming for Everybody. My name is Charles Severance, and this is my reading of the 1978 C programming book written by Brian Kernighan and Dennis Ritchie. At times, I add my own interpretation of the material from a historical perspective.

## Chapter 4: Functions and Program Structure

Functions break large computing tasks into smaller ones and enable people to build on what others have done instead of starting over from scratch. Appropriate functions can often hide details of operation from parts of the program that don't need to know about them, thus clarifying the whole and easing the pain of making changes. C has been designed to make functions efficient and easy to use. C programs generally consist of numerous small functions rather than a few big ones. A program may reside on one or more source files in any convenient way. The source files may be compiled separately and loaded together along with previously compiled functions from libraries. We will not go into that process here, since the details vary according to the local system.

Most programmers are familiar with library functions for input and output like `getchar` and `putchar`, and numerical computations like sine, cosine, and square root. In this chapter, we will show more about writing new functions.

### 4.1 Basics

To begin, let us design and write a program to print each line of input that contains a particular pattern or string of characters. This is a special function of the Unix utility program `grep`. For example, searching for the pattern "the" in the set of lines:

```txt
now is the time for all good men to come to the aid of their party
```

will produce the output:

```txt
now is the time
men to come to the aid of their party
```

The basic structure of the task falls neatly into three pieces:

```txt
while there's another line
    if that line contains a pattern
        print it
```

Although it's certainly possible to put the code for all of this in one `main` routine, a better way is to use the natural structure to advantage by making each part a separate function. Three small pieces are easier to deal with than one big one because irrelevant details can be buried in the functions, the chance of unwanted interactions minimized, and the pieces might even be useful later in their own right. "While there is another line" is `getline`—a function we wrote in Chapter 1—and "print it" is `printf`, which someone has already provided for us. This means that we need to only write a routine which decides if the line contains an occurrence of the pattern. We can solve that problem by stealing a design from PL/I: the function `index(s, t)` returns the position or index in the string `s` where the string `t` begins, or -1 if `s` doesn't contain `t`. We use zero rather than one as the starting position in `s` because C arrays always begin at position zero. When we later need more sophisticated pattern matching, we only have to replace `index`; the rest of the code can remain the same.

Recall that because the modern `stdio.h` defines a `getline` function, whenever the book writes this function to teach a feature of functions, we rename it to `get_line`. Given this much design, filling in the details of the program is straightforward. Here's the whole thing so you can see how the pieces fit together. For now, the pattern to be searched for is a literal string in the argument of `index`, which is not the most general of mechanisms; we will return shortly to a discussion of how to initialize character arrays, and in Chapter 5 we will show how to make the pattern a parameter that is set when the program is run. This is also a new version of `getline`; you might find it instructive to compare it to the one in Chapter 1.

```c
#include <stdio.h>
#define MAXLINE 1000

main()
{
    char line[MAXLINE];

    while (get_line(line, MAXLINE) > 0)
        if (index(line, "the") >= 0)
            printf("%s", line);
}

get_line(s, lim)
char s[];
int lim;
{
    int c, i;

    for (i = 0; i < lim - 1 && (c = getchar()) != EOF && c != '\n'; ++i)
        s[i] = c;
    if (c == '\n') {
        s[i] = c;
        ++i;
    }
    s[i] = '\0';
    return(i);
}

index(s, t)
char s[], t[];
{
    int i, j, k;

    for (i = 0; s[i] != '\0'; i++) {
        for (j = i, k = 0; t[k] != '\0' && s[j] == t[k]; j++, k++)
            ;
        if (t[k] == '\0')
            return(i);
    }
    return(-1);
}
```

Each function has the form:

```txt
name (argument list, if any) in parentheses
argument declarations, if any
{
    declarations and statements, if any
}
```

As suggested, various parts may be absent. A minimal function is:

```c
dummy() {}
```

which does nothing. A do-nothing function is sometimes useful as a placeholder during program development.

The function name may also be preceded by a type if the function returns something other than an integer value; this is the topic of the next section. A program is just a set of individual function definitions. Communication between the functions is in this case by arguments and values returned by the functions; it can also be via external variables. The functions can occur in any order in the source file, and the source program can be split into multiple files so long as no function is split.

The `return` statement is the mechanism for returning a residual value from the called function to its caller. Any expression can follow `return`:

```c
return(expression);
```

The calling function is free to ignore the return value if it wishes. Furthermore, there need not be an expression after the `return`; in that case, no value is returned to the caller. Control also returns to the caller with no value when execution falls off the end of the function by reaching the right closing brace. It is not illegal, but probably a sign of trouble, if a function returns a value from one place and no value from another place. In any case, the residual value of a function which does not return one is certain to be garbage. The C verifier `lint` checks for such errors.

The mechanics of how to compile and load a program which resides on multiple source files vary from one system to the next. On the Unix system, for example, the `cc` command mentioned in Chapter 1 does the job. Suppose that three functions are in three files called `main.c`, `get_line.c`, and `index.c`. Then the command:

```bash
cc main.c get_line.c index.c
```

compiles the three files and places the resulting relocatable object code in files `main.o`, `get_line.o`, and `index.o`, and loads them all into an executable file named `a.out`. If there is an error, say in `main.c`, that file can be recompiled by itself and the result loaded with the previous object files with the command:

```bash
cc main.c get_line.o index.o
```

The `cc` command uses the `.c` suffix versus `.o` suffix naming convention to distinguish source files from object files.

I would note that this `cc` example exactly as the authors have wrote it does not quite work as described in modern C compilers. If you want to compile your source code and leave the compiled object code around after the compile, you add the `-c` option to the compiler call. Modern C compilers generally do accept multiple files with either `.c` or `.o` suffixes and combine them into a runnable application.

### 4.2 Functions Returning Non-Integers

So far, none of our programs has contained any declaration of the type of a function. This is because by default, a function is implicitly declared by its appearance in an expression or statement, such as:

```c
while (get_line(line, MAXLINE) > 0)
```

If a name which has not been previously declared occurs in an expression and is followed by a left parenthesis, it is declared by context to be a function name. Furthermore, by default, the function is assumed to return an `int`. Since `char` promotes to `int` in expressions, there is no need to declare functions that return `char`. These assumptions cover the majority of cases, including all of our examples so far.

I would add that's not quite true anymore in modern C languages. You are required to provide a type for each function. If you leave off the type for a function declaration, at a minimum you will get a strong warning message. But sometimes functions do not intend to return anything at all, and so the `void` type was invented to indicate that a function returns nothing. The rule of requiring a type on a modern function definition in C—even if it's `void`—allows the compiler to check to make sure all of your return values in a function match the expected return type.

Back to the text: But what happens if a function must return some other type? Many numerical functions like square root `sqrt` and cosine return `double`; other specialized functions return other types. To illustrate how to deal with this, let us write and use the function `atof`, which converts its argument string `s` to its double-precision floating-point equivalent. `atof` is an extension of `atoi`, which we wrote versions of in Chapters 2 and 3. It handles an optional sign and decimal point, and the presence or absence of either the integer or fractional part. We note that this is not a high-quality input conversion routine—to do everything takes a bit more space than we care to use here in this book.

First, `atof` must declare the type of the value it returns, since it's not `int`. Because `float` is converted to `double` in expressions, there is no point in saying that `atof` returns `float`; we might as well make use of the extra precision and thus declare it to return `double`. The type name precedes the function name, like this:

```c
double atof(s)
char s[];
{
    double val, power;
    int i, sign;

    for (i = 0; s[i] == ' ' || s[i] == '\n' || s[i] == '\t'; i++)
        ;   /* skip whitespace */
    sign = 1;
    if (s[i] == '+' || s[i] == '-')
        sign = (s[i++] == '+') ? 1 : -1;
    for (val = 0.0; s[i] >= '0' && s[i] <= '9'; i++)
        val = 10.0 * val + (s[i] - '0');
    if (s[i] == '.')
        i++;
    for (power = 1.0; s[i] >= '0' && s[i] <= '9'; i++) {
        val = 10.0 * val + (s[i] - '0');
        power *= 10.0;
    }
    return(sign * val / power);
}
```

Second, and just as important, the calling routine must state that `atof` returns a non-`int` value. The declaration is shown in the following primitive desk calculator—barely adequate for checkbook balancing—which reads one number per line, optionally preceded by sign, and adds them all up, printing the sum after each input. This example is from page 70 of the textbook:

```c
#include <stdio.h>
#define MAXLINE 100

main()
{
    double sum, atof();
    char line[MAXLINE];

    sum = 0;
    while (get_line(line, MAXLINE) > 0)
        printf("\t%.2f\n", sum += atof(line));
}
```

The declaration:

```c
double sum, atof();
```

says that `sum` is a `double` variable and that `atof` is a function that returns a `double` value. As a mnemonic, it suggests that `sum` and `atof(...)` are both double-precision floating-point values. Unless `atof` is explicitly declared in both places, C assumes it returns an integer and you will get nonsense answers. If `atof` itself and the call to it in `main` are typed inconsistently within the same source file, it will be detected by the compiler. But if, as is more likely, `atof` were compiled separately, the mismatch would not be detected, and `atof` would return a `double` which `main` would treat as an `int`, and meaningless answers would result. `lint` catches this error.

Given `atof`, we could in principle write `atoi` to convert a string to an integer in terms of it:

```c
int atoi(s)
char s[];
{
    double atof();

    return((int) atof(s));
}
```

Note the structure of the declarations in the `return` statement. The value in the expression and `return` expression is always converted to the type of the function before the `return` is taken. Therefore, the value of `atof` (a `double`) is converted automatically to `int` when it appears in a `return`, since the function `atoi` returns an `int`. The conversion of a floating-point value to `int` truncates any fractional part, as we discussed in Chapter 2.

### 4.3 More on Function Arguments

In Chapter 1, we discussed the fact that function arguments are passed by value—that is, the called function receives a private temporary copy of each argument, not its address. This means that the function cannot affect the original argument in the calling function. Within a function, each argument is a local variable initialized to the value with which the function was called. When an array name appears as an argument to a function, the location of the beginning of the array is passed; elements are not copied. The function can alter elements of the array by subscripting from this location. The effect is that arrays are always passed by reference. In Chapter 5, we will discuss the use of pointers to permit functions to affect non-arrays in calling functions.

A bit of a digression: since including an array as an argument passes the location or memory address of the array into the function, the function can change the items in the array using array subscripts. In particular, the array contents are not copied when an array is passed into a C function. When we get to structures in a future chapter, we will find that the content of structures also are passed using the address of the entire structure, so structures are passed by reference as well. When thinking about pass-by-reference or pass-by-value, remember that a `char` variable is a single item similar to `int` and passed by value (i.e., it is copied). C strings are arrays of characters, so they are passed by reference. Python follows this design for the same efficiency reason as C: normal single variables like `int` or `float` are copied before being passed into a function and therefore passed by value; collections like `list` or `dict` are passed into functions by reference so the contents can be changed within a function. Python strings are not technically copied when being passed into a function, but the way assignments happen in Python make it seem like strings are passed by value since they can never be modified. You can learn more with a bit of web research, but the easy way is to imagine in Python that strings are passed by value with a clever trick to avoid requiring a copy for every function call. PHP follows the same pattern of passing numbers and strings by value and passing arrays by reference. PHP passes strings by value without requiring a copy again using clever runtime code. Because in Java, JavaScript, and PHP strings are objects (which we haven't discussed much yet), those languages can make sure that strings act as if they were passed by value and not passed by reference the way they are always passed in C.

C made a decision on its runtime based on getting the maximum performance out of the hardware of the 1970s at the expense of making it too easy to write code that overwrites memory and leads to corrupted programs that have dangerous and undefined behavior. Languages like PHP, Java, and JavaScript add a small amount of runtime overhead to do things like store the length of an array and make sure we programmers don't over-reference the array and overwrite random bits of our program's code or data. The creators of C placed more priority on speed and efficient use of memory than safety. It is like driving an automobile in the rain without ABS (automatic braking system): it is fast but dangerous and should be reserved for highly skilled and very careful programmers and drivers, and those drivers should probably be on a race course.

By the way, there is no entirely satisfactory way to write a portable function that accepts a variable number of arguments because there is no portable way for the called function to determine how many arguments were actually passed in a given call. Thus you can't write a truly portable function that will compute the maximum of an arbitrary number of arguments, as well as the `max` functions that are built into Fortran and PL/I. It is generally safe to deal with a variable number of arguments if the called function doesn't use an argument that was not actually supplied and if the types are consistent. `printf`, the most common C function with a variable number of arguments, uses information from the first argument (which is the formatting string) to determine how many other arguments are present and what their types are. It fails badly if the caller does not supply enough arguments or if types are not what the first argument says. It is also non-portable and therefore must be modified for different programming environments. Alternatively, if arguments are of known types, it is possible to mark the end of the argument list in some agreed-upon way, such as a special argument value (often zero) that stands for the end of the arguments.

Interestingly, modern languages like Python, PHP, and Java go to great lengths to make variable-length argument lists work predictably and portably. The syntax for variable-length argument lists in these languages can be a bit obtuse at times, but at least it's allowed, documented, reliable, and portable.

### 4.4 External Variables

A C program consists of a set of external objects, which are either variables or functions. The adjective "external" is used primarily in contrast to "internal," which describes arguments and automatic variables defined inside functions. External variables are defined outside any function and are thus potentially available to many functions. Functions themselves are always external because C does not allow functions to be defined inside other functions. By default, external variables are also global, so that all references to such a variable by the same name (even from functions that are compiled separately) are references to the same thing. In this sense, external variables are analogous to Fortran `COMMON` or PL/I `EXTERNAL`. We will later see how to define external variables and functions that are not globally available, but instead only visible within a single source file.

Because external variables are globally accessible, they provide an alternative to function arguments and return values for communicating data between functions. Any function may access an external variable by referring to it by name if the name has been declared somehow. If a large number of variables must be shared among functions, external variables are more convenient and efficient than long argument lists. As pointed out in Chapter 1, however, this reasoning should be applied with some caution, for it can have a bad effect on program structure and lead to programs with many data connections between functions.

A second reason for using external variables concerns initialization. In particular, external arrays may be initialized, but automatic (i.e., internal) arrays may not. We will treat initialization near the end of this chapter. The third reason for using external variables is their scope and lifetime. Automatic variables are internal to a function; they come into existence when the routine is entered and disappear when it's left. External variables, on the other hand, are permanent; they do not come and go, so they retain values from one function invocation to the next. Thus if two functions must share some data yet neither calls the other, it is often most convenient if the shared data is kept in external variables rather than passed in and out via arguments.

Let's examine this issue further with a larger example. The problem is to write a calculator program, better than the previous one. This one permits `+`, `-`, `*`, and `/`, and `=` will print the answer. Because it is somewhat easier to implement, the calculator will use reverse Polish notation instead of infix notation. Reverse Polish notation is the scheme used by, for example, Hewlett-Packard pocket calculators. In reverse Polish notation, each operator follows its operands. An infix expression like:

```txt
(1 - 2) * (4 + 5) =
```

is entered as:

```txt
1 2 - 4 5 + *
```

Parentheses are not needed in reverse Polish notation. The implementation is quite simple: each operand is pushed onto a stack; when an operator arrives, the proper number of operands (two for binary operators) are popped, the operator applied to them, and the result is pushed back onto the stack. In the example above, 1 and 2 are pushed, then replaced by their difference (-1). Next, 4 and 5 are pushed, then replaced by their sum (9). Then the product of -1 and 9, which is -9, replaces them on the stack. Then the `=` operator prints the top element without removing it, so intermediate steps in a calculation can be checked.

The operations of pushing and popping a stack are trivial, but by the time error detection and recovery are added, they're long enough so it's better to put each in a separate function than to repeat the code throughout the whole program. And there should be a separate function for fetching the next input operator or operand. Thus the overall structure of the program is:

```txt
while next operator or operand is not end-of-file
    if it's a number
        push it
    else if it's an operator
        pop operands
        do operation
        push result
    else
        error
```

The main design decision that has not yet been discussed is where the stack is—that is, what routines access it directly. One possibility is to keep it in `main` and pass the stack and current stack position to the routines that `push` and `pop` it. But `main` doesn't need to know about the variables that control the stack; it should only think about pushing and popping. So we have decided to make the stack and its associated information external variables accessible to `push` and `pop`, but not to `main`.

Translating this outline to code is easy enough. The `main` program is primarily a big `switch` on the type of operator or operand. This is a more typical use of `switch` than the one shown in Chapter 3. This sample code is from page 74 of the textbook:

```c
#include <stdio.h>
#define MAXOP 20
#define NUMBER '0'   /* signal that a number was found */
#define TOOBIG 'N'   /* signal that the string is too big */

main()
{
    int type;
    char s[MAXOP];
    double op2, atof(), pop(), push();

    while ((type = getop(s, MAXOP)) != EOF)
        switch (type) {
            case NUMBER:
                push(atof(s));
                break;
            case '+':
                push(pop() + pop());
                break;
            case '*':
                push(pop() * pop());
                break;
            case '-':
                op2 = pop();
                push(pop() - op2);
                break;
            case '/':
                op2 = pop();
                if (op2 != 0.0)
                    push(pop() / op2);
                else
                    printf("zero divisor popped\n");
                break;
            case '=':
                printf("\t%f\n", push(pop()));
                break;
            case 'c':
                clear();
                break;
            case TOOBIG:
                printf("%.20s ... is too long\n", s);
                break;
            default:
                printf("unknown command %c\n", type);
                break;
        }
}
```

Now we're going to have a separate file that has some of these functions defined. This file is on page 75 of the textbook. This file will be compiled separately but then later linked all together with the main program.

```c
#include <stdio.h>
#define MAXVAL 100   /* maximum depth of the stack */

int sp = 0;
double val[MAXVAL];

double push(f)
double f;
{
    if (sp < MAXVAL)
        return(val[sp++] = f);
    else {
        printf("error: stack full\n");
        clear();
        return(0.0);
    }
}

double pop()
{
    if (sp > 0)
        return(val[--sp]);
    else {
        printf("error: stack empty\n");
        clear();
        return(0.0);
    }
}

clear()
{
    sp = 0;
}
```

I would note that just read this one carefully—they're very good at using side-effect operators and side-effect assignments to keep this code very simple and succinct, and you really have to understand a lot of the other stuff that you've covered in the book up to this point.

Back to the text: The command `c` clears the stack with a function `clear`, which can also be used by `push` and `pop` in case of error. We'll return to `getop` in a moment. As discussed in Chapter 1, a variable is external if it is defined outside the body of any function. Thus the stack and stack pointer, which must be shared by `push`, `pop`, and `clear`, are defined outside the three functions. But if `main` itself does not refer to the stack or stack pointer, their representation is carefully hidden. Thus the code for the `=` operator must use:

```c
push(pop());
```

to examine the top of the stack without disturbing it.

Notice also that because `+` and `*` are commutative operators, the order in which the popped operands are combined is irrelevant, but for the `-` and `/` operators, the left and right operands must be distinguished. This example code above shows why it's important to remember the K&R C rearrangement license as it applies to operators that are associative and commutative. If the code for the minus operator were written as:

```c
push(pop() - pop());
```

there is no guarantee that the left `pop` will run before the right `pop`, and since these functions access global variables and have side effects, it is important to force the compiler not to rearrange the order of the function calls. To force the evaluation order, the code is broken into two statements:

```c
op2 = pop();
push(pop() - op2);
```

Now you might think that the lesson here is that the K&R C rearrangement license—which was done to allow optimization in performance—is a bad idea. But the more important lesson is that writing low-level utility functions like `push` and `pop` that use global variables and have side effects is a dangerous pattern in any programming language.

### 4.5 Scope Rules

The functions and external variables that make up a C program need not all be compiled at the same time. The source text of the program may be kept in several files, and previously compiled routines may be loaded from libraries. The two questions of interest are: how are declarations written so that variables are properly declared during compilation, and how are declarations set up so that all the pieces will be properly linked or connected when the program is loaded?

The scope of a name is the part of the program over which the name is defined. For an automatic variable declared at the beginning of a function, the scope is the function in which the name is declared, and variables of the same name in different functions are unrelated. The same is true of the arguments of the function. The scope of an external variable lasts from the point at which it is declared in a source file to the end of that file.

For example, if `val`, `sp`, `push`, `pop`, and `clear` are defined in one file in the order shown above, that is:

```c
int sp = 0;
double val[MAXVAL];

double push(f) { ... }
double pop() { ... }
clear() { ... }
```

then the variables `val` and `sp` may be used in `push`, `pop`, and `clear` simply by naming them, and no further declarations are needed. On the other hand, if an external variable is to be referenced before it is defined, or it is defined in a different source file from the one in which it's being used, then an `extern` declaration is mandatory.

It is very important to distinguish between the declaration of an external variable and its definition. A declaration announces the property of the variable (its type, its size, etc.); a definition also causes storage to be allocated. If the lines:

```c
int sp;
double val[MAXVAL];
```

appear outside any function, they define the external variables `sp` and `val`, cause the storage to be allocated, and also serve as the declaration for the rest of that source file. On the other hand, the lines:

```c
extern int sp;
extern double val[];
```

declare for the rest of the source file that `sp` is an `int` and `val` is a `double` array whose size is determined and allocated elsewhere, but they do not create variables or allocate storage for them. There must be only one definition of an external variable among all the files that make up the source program. Other files may contain `extern` declarations to access it. There may also be an `extern` declaration in the file containing the definition. Any initialization of an external variable goes only with the definition. Array sizes must be specified with the definition but are optional with the `extern` declaration.

Although it is not a likely organization for this program, `val` and `sp` could be defined and initialized in one file, and the functions `push`, `pop`, and `clear` defined in another. Then these definitions and declarations would be necessary to tie them together. In file one, we would see:

```c
int sp = 0;
double val[MAXVAL];
```

and in file two:

```c
extern int sp;
extern double val[];

double push(f) { ... }
double pop() { ... }
clear() { ... }
```

Because the `extern` declarations in file two lie ahead and outside the three functions, they apply to all of them; one set of declarations suffices for all of file two. For larger programs, the `#include` file inclusion facility (discussed later in this chapter) allows one to keep only a single copy of the `extern` declarations for the program and have that inserted in each source file as it's being compiled.

Let us now turn to the implementation of `getop`, the function that fetches the next operator or operand. The basic task is easy: skip blanks, tabs, and newlines. If the character is not a digit or a decimal point, return it. Otherwise, collect a string of digits that might include a decimal point and return `NUMBER`, a single signal that a number has been collected. The routine is substantially complicated by an attempt to handle the situation properly when an input number is too long. `getop` reads digits (perhaps with an intervening decimal point) until it doesn't see anymore, but only stores the ones that fit. If there was no overflow, it returns `NUMBER` in the string of digits. If the number was too long, however, `getop` discards the rest of the input line so the user can simply retype the line from the point of error; it returns `TOOBIG` as the overflow signal. This example code is from page 78 of the textbook:

```c
getop(s, lim)
char s[];
int lim;
{
    int i, c;

    while ((c = getch()) == ' ' || c == '\t' || c == '\n')
        ;   /* skip blanks */
    if (c != '.' && (c < '0' || c > '9'))
        return(c);
    s[0] = c;
    for (i = 1; (c = getch()) >= '0' && c <= '9'; i++)
        if (i < lim)
            s[i] = c;
    if (c == '.') {
        if (i < lim)
            s[i] = c;
        for (i++; (c = getch()) >= '0' && c <= '9'; i++)
            if (i < lim)
                s[i] = c;
    }
    if (i < lim) {
        ungetch(c);
        s[i] = '\0';
        return(NUMBER);
    } else {
        while (c != '\n' && c != EOF)
            c = getch();
        s[lim - 1] = '\0';
        return(TOOBIG);
    }
}
```

What are `getch` and `ungetch`? Well, it is often the case that a program reading input cannot determine that it has read enough until it has read too much. One instance is collecting characters that make up a number until the first non-digit is seen. The number is not complete, but then the program has read one character too far, and that is a character it is not prepared for. The problem would be solved if it were possible to "unread" the unwanted character. Then every time the program reads one character too many, it could push it back on the input, so that the rest of the code would behave as if it had never been read. Fortunately, it is easy to simulate un-getting a character by writing a pair of cooperating functions. `getch` delivers the next input character to be considered; `ungetch` puts the character back on the input, so the next call to `getch` will return it again. How they work together is simple: `ungetch` puts the pushed-back characters into a shared buffer—a character array. `getch` reads from the buffer if there's anything there, and then it calls `getchar` if the buffer is empty. There must be an index variable which records the position of the current character in the buffer. Since the buffer and index are shared by `getch` and `ungetch` and must retain their values between calls, they must be external to both routines. Thus we can write `getch` and `ungetch` and their shared variables as follows. This is on page 79 of the textbook:

```c
#include <stdio.h>
#define BUFSIZE 100

char buf[BUFSIZE];
int bufp = 0;

int getch()
{
    return((bufp > 0) ? buf[--bufp] : getchar());
}

ungetch(c)
int c;
{
    if (bufp >= BUFSIZE)
        printf("ungetch: too many characters\n");
    else
        buf[bufp++] = c;
}
```

We have used an array for pushback rather than a single character, since the generality may come in handy later.

### 4.6 Static Variables

`static` variables are a third class of storage, in addition to the `extern` and automatic that we've already met. `static` variables may either be internal or external. Internal `static` variables are local to a particular function just like automatic variables are, but unlike automatics, they remain in existence rather than coming and going each time the function is activated. This means that internal `static` variables provide private, permanent storage in a function. Character strings that appear within a function, such as the arguments of `printf`, are internal `static`. An external `static` variable is known within the remainder of the source file in which it's declared, but not in any other file. External `static` thus provides a way to hide names like `buf` and `bufp` in the `getch`/`ungetch` combination, which must be external so they can be shared, yet which should not be visible to users of `getch` and `ungetch` so there's no possibility of conflict. If the two routines are compiled in one file as in:

```c
static char buf[BUFSIZE];
static int bufp = 0;

getch() { ... }
ungetch(c) { ... }
```

then no other routine will be able to access `buf` and `bufp`. In fact, they will not conflict with the same names in other files of the same program.

`static` storage, whether internal or external, is specified by prefixing the normal declaration with the word `static`. The variable is external if it's defined outside of any function and internal if defined inside a function. Normally, functions are external objects; their names are known globally. It is possible for a function, however, to be declared `static`; this makes its name unknown outside the file in which it's declared.

In C, `static` connotes not only permanence but also a degree of what might be called "privacy." Internal `static` objects are known only inside one function. External `static` objects (variables or functions) are known only within the source file in which they appear; their names do not interfere with variables or functions of the same name in other files. External `static` variables and functions provide a way to conceal data objects and any internal routines that manipulate them, so that other routines and data cannot conflict even inadvertently. For example, `getch` and `ungetch` form a module for character input with pushback; `buf` and `bufp` should be `static` so they're inaccessible from the outside. In the same way, `push`, `pop`, and `clear` form a module for stack manipulations; `val` and `sp` would also be external `static`.

### 4.7 Register Variables

The fourth and final storage class is called `register`. A `register` declaration advises the compiler that the variable in question will be heavily used; when possible, register variables are placed in machine registers, which may result in smaller and faster programs. The `register` declaration looks like:

```c
register int x;
register char c;
```

and so on. The `int` part may be omitted. `register` can only be applied to automatic variables and the formal parameters of a function. In this latter case, the function declaration looks like:

```c
f(c, n)
register int c, n;
{
    register int i;
    ...
}
```

In practice, there are some restrictions on register variables, reflecting the realities of the underlying hardware. Only a few variables in each function may be kept in registers, and only certain types are allowed. The word `register` is ignored for excess or disallowed declarations, and it is not possible to take the address of a `register` variable (a topic that will be covered in Chapter 5). The specific restrictions vary from machine to machine. As an example, on the PDP-11, only the first three `register` declarations in a function are effective, and the types must be `int`, `char`, or pointer.

As a quick aside, the description of the details of the implementation of the `register` modifier on the PDP-11 is a delightful peek into how the C compiler generated runtime code on that particular system in the 1970s. As compilers have become more sophisticated, the compiler could decide which variables to keep in registers far better than the programmer could. Since how variables would be allocated to registers might be different on different hardware architectures, the `register` indication is generally ignored by modern C compilers, so you should probably never use it in your code. As a matter of fact, I wrote a sample C program and compiled it with the `-S` option so I could see the generated assembly language with and without the `register` declaration. With optimization, there was no difference between the code generated with or without the `register` declaration. The reason the generated assembly code was identical once you take a look at it was—regardless of the use of the `register` keyword—that the C optimizer on my ARM-based computer in 2022 realized the best way to implement the code was to keep both of the variables in registers because the loop code was so simple, and the CPU in my computer has plenty of registers and optimized any loading and storing of the data for these variables right out of the program.

In 1978, the authors likely included the `register` function as a feature to convince the experienced assembly language programmers that they should write all but the lowest-level code in C—write a little tiny bit in assembly and write everything else in C. So here's an example that's not in the textbook—it's on page 81 if it were in the textbook—you can see this code at `www.cc4.com/code/page81`, and this is code that I wrote to play with the `register` keyword to mostly convince myself it was pointless to use it:

```c
#include <stdio.h>

int main()
{
    int compute;
    register int iter;

    scanf("%d", &compute);
    printf("compute %d\n", compute);
    for (iter = 0; iter < 1000; iter++) {
        compute = (compute * 22) * 7;
        if (compute > 1000)
            compute = compute % 1000;
    }
    printf("compute %d\n", compute);
}
```

Now, some of these—I wrote this code in a way that tries to convince the optimizer that I'm actually going to use these values. That's why I read the value from input as compared to a constant—it would actually optimize, the optimizer is so smart that it would just eliminate all the constant calculations. But that's my sample playing with `register`.

### 4.8 Block Structure

C is not a block-structured language in the sense of PL/I or ALGOL in that functions may not be defined within other functions. On the other hand, variables can be defined in a block-structured fashion. Declarations of variables (including initializations) may follow the left brace that introduces any compound statement, not just the one that begins a function. Variables declared this way supersede any identically named variables in outer blocks and remain in existence until the matching right brace. For example:

```c
if (n > 0) {
    int i;   /* declare a new i */
    for (i = 0; i < n; i++)
        ...
}
```

The scope of the variable `i` is the true branch of the `if`; this `i` is unrelated to any other `i` in the program. Block structure also applies to external variables. Given the declarations:

```c
int x;

f()
{
    double x;
    ...
}
```

Then within the function `f`, occurrences of `x` refer to the internal `double` variable; outside of `f`, they refer to the external integer. The same is true of the names of formal parameters; for example:

```c
int z;   /* outside of any function */

f(z)
double z;
{
    ...
}
```

Within function `f`, `z` refers to the formal parameter, not the external variable.

### 4.9 Initialization

Initialization has been mentioned in passing many times so far, but always peripherally to some other topic. This section summarizes some of the rules now that we have discussed the various storage classes. In the absence of explicit initialization, external and `static` variables are guaranteed to be initialized to zero; automatic and `register` variables have undefined (garbage) values.

Simple variables (not arrays or structures) may be initialized when they are declared by following the name with an equal sign and a constant expression:

```c
int x = 1;
char squote = '\\';
long day = 60 * 24;   /* minutes in a day */
```

For external and `static` variables, the initialization is done once, conceptually at compile time. For automatic and `register` variables, it is done each time the function or block is entered. For automatic and `register` variables, the initializer is not restricted to being a constant; it may in fact be any valid expression involving previously defined values, even function calls. For example, the initializations of the binary search program that we wrote in Chapter 3 could be written as:

```c
binary(x, v, n)
int x, v[], n;
{
    int low = 0;
    int high = n - 1;
    int mid;
    ...
}
```

instead of initializing these as the first executable statements:

```c
binary(x, v, n)
int x, v[], n;
{
    int low, mid, high;
    low = 0;
    high = n - 1;
    ...
}
```

In effect, initializations of automatic variables are just shorthand for assignment statements. Which form to prefer is largely a matter of taste; we have generally used explicit assignments because initializers in declarations are harder to see.

Automatic arrays may not be initialized. External and `static` arrays may be initialized by following the declaration with a list of initializers enclosed in braces and separated by commas. For example, the character counting program of Chapter 1, which originally was:

```c
main()
{
    int c, i, nwhite, nother;
    int ndigit[10];
    nwhite = nother = 0;
    for (i = 0; i < 10; i++)
        ndigit[i] = 0;
    ...
}
```

could be written instead using initializers as follows:

```c
int nwhite = 0;
int nother = 0;
int ndigit[10] = {0, 0, 0, 0, 0, 0, 0, 0, 0, 0};

main()
{
    int c, i;
    ...
}
```

These initializations are actually all unnecessary since they're all zero anyway, but it's good form to make them explicit anyway. If there are fewer initializers than the specified size, the others will be zero. It is an error to have too many initializers. Regrettably, there is no way to specify the repetition of an initializer, nor to initialize an element in the middle of the array without supplying all the intervening values as well.

Character arrays are a special case of initialization; a string may be used instead of the braces and commas notation, as in:

```c
char pattern[] = "The";
```

This is a shorthand for the longer but equivalent:

```c
char pattern[] = {'T', 'h', 'e', '\0'};
```

When the size of an array of any type is omitted, the compiler will compute the length of the array by counting the initializers. In this specific case, the size of `pattern` is 4 (three actual characters plus the terminating `\0`).

I would note that the primary difference between C and C-influenced languages like Java, PHP, and JavaScript is that C strings are character arrays while in the other languages strings are objects. These string objects do have inside themselves an array of bytes or characters, but they also keep track of things like the length of the string and provide functionality like `extract substring` in the methods in these objects. In C, there is a set of library functions that perform string operations like compare two strings, while string comparison is built into the string objects in each of the other languages. Strings as character arrays allow programmers to build very fast low-level code in libraries and operating systems, but to write the code well you need to understand what is really going on at the low level.

### 4.10 Recursion

C functions may be used recursively; that is, a function may call itself either directly or indirectly. One traditional example involves printing of a number as a character string. As we mentioned before, the digits are generated in the wrong order: low-order digits are available before high-order digits, but they have to be printed in the other way around. There are two solutions to this problem. One is to store the digits in an array as they are generated and then print them in reverse order, as we did in Chapter 3 with `itoa`. The first version of `printd` follows this pattern. This is sample code on page 85 of the textbook:

```c
#include <stdio.h>

printd(n)
int n;
{
    char s[10];
    int i;

    if (n < 0) {
        putchar('-');
        n = -n;
    }
    i = 0;
    do {
        s[i++] = n % 10 + '0';
    } while ((n /= 10) > 0);
    while (--i >= 0)
        putchar(s[i]);
}
```

The alternative is a recursive solution in which each call of `printd` first calls itself to cope with any leading digits, then prints the trailing digit after that call returns. This is an example on page 85 of the textbook:

```c
#include <stdio.h>

printd(n)
int n;
{
    int i;

    if (n < 0) {
        putchar('-');
        n = -n;
    }
    if ((i = n / 10) != 0)
        printd(i);
    putchar(n % 10 + '0');
}
```

When a function calls itself recursively, each invocation gets a fresh set of all the automatic variables, quite independent of the previous set. Thus in `printd(123)`, the first `printd` has `n = 123`; it passes 12 to a second `printd`, then prints 3 when that one returns. In the same way, that second `printd` passes 1 to a third, which prints it, and then prints 2.

Recursion generally provides no saving in storage, since somewhere a stack of values is being processed or has to be maintained; nor will it be faster. But recursive code is more compact and often much easier to write and understand. Recursion is especially convenient for recursively defined data structures like trees. We will see a nice example in Chapter 6.

As an aside, recursion, recursion, recursion, recursion—is a beloved concept in computer science. It is often taught early in most programming courses because it is just so cool. Most examples are sadly like computing factorial or the example above converting an integer to a string, and they're not good uses of recursion actually. But when you do finally find yourself in need of traversing a tree-based structure like an XML document or parsing a mathematical expression with parentheses, recursion is the ideal solution. So the problem in a sense is not recursion but when it is taught and what examples are used. Interestingly, Kernighan and Ritchie include the correct warning about using recursion when it is not the best solution in the above text, and it bears another read.

Back to the book: Recursion generally provides no saving in storage, since somewhere a stack of values is being processed or has to be maintained; nor will it be faster. But recursive code is more compact and often much easier to write and understand. Recursion is especially convenient for recursively defined data structures like trees. We will see a nice example in Chapter 6. I couldn't have said it better.

### 4.11 The C Preprocessor

C provides certain language extensions by means of a simple macro preprocessor. The `#define` capability, which we have used, is the most common of these extensions. Another is the ability to include the entire contents of other files during compilation.

**File Inclusion**: To facilitate handling of `#define`s and declarations among other things, C provides a file inclusion feature. Any line that looks like:

```c
#include "filename"
```

is replaced by the contents of the file name. The quotes are indeed mandatory. Often a line or two of this form appears at the very beginning of each source file to include common `#define` statements and `extern` declarations for global variables. `#include`s may be nested. `#include` is the preferred way to tie declarations together for a large problem, and in a large program it guarantees that all the source files will be supplied with the same definitions and variable declarations, thus eliminating a particularly nasty kind of bug. Of course, when an include file is changed, all the files that depend on it must be recompiled.

**Macro Substitution**: A definition of the form:

```c
#define YES 1
```

calls for a macro substitution of the simplest kind—replacing a logical name by a string of characters. The names in the `#define` have the same forms as the C identifiers. The replacement text is arbitrary; normally the replacement text is the rest of the line. A long definition may be continued by placing a backslash at the end of the line to be continued. The scope of the name defined with `#define` is from its point of definition to the end of the source file. Names may be redefined, and a definition may use previous definitions. Substitutions do not take place within quoted strings, so for example if `YES` is a defined name, there would be no substitution in:

```c
printf("YES");
```

Since the implementation of `#define` is a macro prepass, not part of the compiler proper, there are very few grammatical restrictions on what can be defined. For example, ALGOL fans can say:

```c
#define then
#define begin {
#define end ; }
```

and then write approximate ALGOL:

```c
if (i > 0) then
begin
    a = 1;
    b = 2;
end
```

It is also possible to define macros with arguments, so the replacement text depends on the way the macro is called. As an example, to define a macro called `max` like this:

```c
#define max(a, b) ((a) > (b) ? (a) : (b))
```

Now the line:

```c
x = max(p+q, r+s);
```

will be replaced in the preprocessor by the line:

```c
x = ((p+q) > (r+s) ? (p+q) : (r+s));
```

This provides a maximum function that expands into inline code rather than a function call. So long as the arguments are treated consistently, this macro will serve for any data type; there is no need for different kinds of macros for different data types as there would be with functions. Of course, if you examine the expansion of `max` above, you will notice some pitfalls: the expressions are evaluated twice—it is bad if they involve side effects like function calls, increment operators, or perhaps `push` and `pop` like we've used before. Some care has to be taken with parentheses to make sure the order of evaluation is preserved. Consider the macro:

```c
#define square(x) x * x
```

When it is invoked as `square(z+1)`, there are even some purely lexical problems. There can be no space between the macro name and the left parenthesis that introduces the argument list. Nevertheless, macros are quite valuable. One practical example is the standard I/O library to be described in Chapter 7, in which `getchar` and `putchar` are defined as macros; obviously `putchar` needs an argument, thus avoiding the overhead of a function call per character processed. Other capabilities of the macro processor are described in Appendix A.

As a bit of a long aside: in this section we are talking about the preprocessor. It is probably a good time to talk about why we use this terminology. For those of you with a computer science degree from back in the day, many of you wrote a compiler as a senior project, just like I did. Building a compiler was a great project because part of the goal of computer science is to understand the technologies that make programming possible, from the language syntax down to the hardware. The compiler that translates our source code into machine code is an essential part of the technology stack that we use. Early compilers for languages like the early Fortran variants tended to be translators; they just translated code one line at a time from a high-level language to assembly language. You could think of early Fortran programs in the 1950s and the 1960s as just more convenient ways to write assembly language. For programmers that knew assembly language, you always needed to be aware of assembly language and the translation that it was going to write. Fast Fortran programs were small, and optimization was done at the Fortran level, often leading to some hard-to-understand code.

By the mid-1970s, programming languages were based on parsing theory, and we used what is called a grammar to define the language. Kernighan and Ritchie kept I/O statements out of the C language to keep its formal definition (i.e., its grammar) as simple as possible. As these new languages emerged, they allowed for more theoretical and powerful approaches to converting source code to machine language. The theoretical advances in compiler and language design meant that parts of the compiler might be reusable across multiple programming languages. Each language could have its own syntax and grammar rules, and they could be plugged into the compiler, and poof, you would have a new programming language. It got to the point where Unix systems had a tool called `yacc`, which stood for "Yet Another Compiler Compiler." You would give it a grammar for your new language and it would make a compiler for you. As a matter of fact, the JavaScript language that was created in 10 days back in 1995 was possible because Brendan Eich had a lot of experience with compiler generators; he defined a grammar for JavaScript and generated his first compiler.

Part of what made a compiler generator possible is the idea of a multi-step compiler, or the tasks of a compiler were broken down into a series of simpler and more well-defined steps. Here are the steps of a typical C compiler in the 1970s:

1. A preprocessor step that takes code with syntax like `#define` and `#include` as its input and produces raw code output with those instructions processed and/or expanded. The preprocessor was a C-to-C transformation.
2. A parser step that took the raw C code, applied the grammar to the language, and created what is called a parse tree. Think of the tree as a hierarchy of statements grouped into blocks grouped into functions, etc.—things like a loop were just one node in a parse tree.
3. A code generator that would turn the parse tree into some kind of simplistic portable internal code that expanded things like loops and `if-else` statements into code.
4. A code optimizer that looked at the internal code and moved things around, eliminating any redundant computations—say, don't compute the same things twice. This step is why the authors make such a big fuss about how there are times where C might do things in a slightly different order in an expression even in the presence of parentheses. Remember the K&R C rearrangement license back in Chapter 2—that rule removes constraints on the compiler's optimization step so it can generate the most efficient code.

I would note that all the steps up to this point did not depend in any way on the actual machine language of the system that they were running on. This meant a preprocessor, parser, code generator, and code optimizer could literally be written in C and used on any architecture. The final step is a code generator that takes the optimized intermediate code and generates the actual assembly and machine language for the processor. For fun, you can add the `-S` parameter to your C compiler and see the resulting assembly language output for your system. If you look at the machine language generated on Intel or AMD processor and compare it to the machine language on an ARM processor, it will look very different because all but the final compiler steps did not depend on the computer where the program is being run. You could actually create a C compiler on a new computer architecture by writing a code generator on the new computer, then running all but the last step of the compiler on one computer, then copying the internal code generated by the compiler to the new compiler and running the code generation step on the new computer. Then you actually have a working C compiler on the new computer, and the first step is usually to recompile the C compiler itself from source code to produce a fully native C compiler on the new computer that can compile all the rest of the C code you have, including possibly the mostly portable elements of the Unix operating system on the new compiler. Yes, describing how to cross-compile and bootstrap a C compiler onto a new computer hardware architecture can give you a headache if you think about it too much, but this notion of bootstrapping a C compiler onto a new architecture was an important technique to move C and Unix to a wide range of very different computer architectures. We see this in action as the Unix-like macOS operating system over the past 20 years was delivered initially on a Motorola 68000 family processors, then on PowerPC processors, then on Intel processors, and most recently on ARM-based processors built by Apple, using the software portability patterns that come from C and Unix and described by Kernighan and Ritchie in this book. Apple now makes their own hardware that can be tuned and evolved over time as their operating system and their applications requirements dictate.

The use of a grammar to define a programming language is one of the reasons that syntax errors are so obtuse. The compiler is not looking at your code like a human; it is following a very set of simple rules to parse your code, and it's stuck with something illogical and gives you a message like "unexpected ')' expected statement block or constant on line 17," and the error is nowhere near line 17. Modern compilers are more sophisticated of course than the steps above, but these steps give you a sense that the compiler does many things to make it so your code can actually run very efficiently. Given that Kernighan and Ritchie were building a programming language (C), a mostly portable operating system written in C (Unix), and a mostly portable C compiler written in C, some of their innovative work and research into compiler design finds its way into this book. So we have a section in this chapter called "The C Preprocessor."

So here we are at the end of Chapter 4, and it's a good time to talk about the word "address." Up to this point in the book, if you count them, the word "address" has been used 10 times without a precise definition beyond the notion that data is stored in memory and the address of the data is where the data is stored in memory. In the next chapter, this notion of the address where the data is stored becomes very real and tangible as we explore pointers as well as the Ampersand and asterisk operators. Up to now, an experienced JavaScript, PHP, or Java programmer can view C as just another set of similar syntax rules with a few quirky runtime bits. But in the next chapter, we will deeply explore the concept of data allocation and location. It turns out that every programming language pays a lot of attention to data allocation and location, but the runtime environments of modern languages work very hard not to expose you to those details. Just because modern languages hide the difficult bits from us, it does not mean that those languages solve the problem using magic. Eventually the problem needs to be solved, and that is why the compiler and low-level runtime elements of languages like PHP, JavaScript, and Java are usually written in C, so the builders of those languages can solve the difficult data storage and allocation problems for you.

This work is based on the 1978 C programming book written by Brian W. Kernighan and Dennis M. Ritchie. Their book is copyright All Rights Reserved by AT&T but is used in this work under fair use because of the book's historical and scholarly significance, its lack of availability, and the lack of an accessible version of the book. The book is augmented in places to help understand its right place in a historical context amidst the major changes of the 1970s and 1980s as computer science evolved from a hardware-first vendor-centered approach to a software-centered approach where portable operating systems and applications written in C could run on any hardware. This is not the ideal book to learn C programming because the 1978 edition does not reflect the modern C language. Using an obsolete book gives us an opportunity to take students back in time and understand how the C language was evolving as it laid the groundwork for a future with portable applications.

Hello and welcome to our lecture on Kernighan and Ritchie Chapter 5, putting some context around it. Chapter 5 is functions and program structure. The first thing I want to call your attention to is Section 5.1. I actually think that Section 5.1 is the most poignant and beautiful section in the book. Everything you've learned up till now—everything talked about, size of data, etc.—has led to the point where you can read 5.1 and understand every word of it. You should enjoy reading it. I think of it as like a love letter from the creators of C to future computer scientists. 5.1 is important. We'll talk a little bit about pointer arithmetic. 5.6 we'll look at the sort of the duality between pointers and integers. Then we'll hit call by reference and call by value that are enabled in C by pointers, and then look at the biggest security hole that C has caused over the past 40-plus years: buffer overflow.

The chapter gets a little dense in some of the sections, and so I'll just have you skim some of those sections. This is the essential example of pointers: we have two variables `int x` and `y`. We have a variable `px` of type pointer; it points to an integer—that's what `int *` means. We store 42 in `x`, and we store the address of `x` into `px` using the Ampersand operator. Then we use the address of `x` which is in `px`, and we use a lookup operator or a dereference operator: `*px`—it says go to the memory location pointed to by `px` and load me an integer and put that into `y`. We can see when we print out `x` is 42 and `y` is 42, and `px` is a long hexadecimal number that is some memory location inside the actual computer. Ampersand and asterisk, and `*` as a sort of a modifier for a type, are the important things.

One of the things you've probably never seen in Python is the `id` function. We've used functions like `type` and `dir`, and there are ways for us to inquire about variables and constants. `id` is a way to ask for the ID of something. Now, in CPython—and just to be clear, there are multiple versions of Python; CPython is the classic one, it's the implementation of Python that happens to be written in C—there are other implementations of Python. What I'm telling you with this `id` function is something that will work for the moment in CPython but not necessarily every other one. If you print it out and you say "what is `x` and what is the ID of `x`," it's kind of like the address. If you look at the documentation, it says "don't think this is the address"—the Python `id` function is not intended to be dereferenceable, meaning we're not supposed to look up memory from that. The fact that it's based on the memory address is a CPython implementation detail that other Python implementations do not follow. Now, if you download the source code `k501.py`, I actually have a completely unauthorized implementation of a lookup/dereference, and it has to know the type of the thing that it's dereferencing: `y = deref(px)` and it can then give me back that integer pointed to by the address. But this is not guaranteed to work; it's not supposed to be how it works. It just is there—things have addresses, and in CPython, at least for this particular version of Python that I'm using, you can use that.

Pointers gives us the ability to do call by reference. If you've done Python, you see that I had a slide in an early version of my Python class that said, "Sorry, Python doesn't do call by reference; it only does call by value, and that means that within a function you change the parameters and nothing happens." But some languages do have call by reference, which means the parameters that come into a function are somehow handles that allow us to actually change the values in the main program or wherever we've been calling from. Languages like Pascal, C, C++, PHP, and C# have this notion—a formal notion of call by reference. Languages that don't have it are like Python, Java, and JavaScript. Now, there is a notion—the fact that I said this is for simple types like integers; objects are passed in, but then if you call methods in objects, you can actually change the data that the object has, but it's not like you're changing the object; you're changing the object's data.

Let's take a look at a bit of code. The first example is actually Pascal—a programming language that was written by Niklaus Wirth in Switzerland in 1970. It had a call by reference and it had this notion of `var`. You're creating a function `funk` that takes two parameters: one is a call by value (`a`) and the other one's call by reference (`b`). We set `a` and `b` to two new numbers, and then in the main program we set `x = 42`, `y = 43`, and then we call the function. You'll notice there's no extra syntax in the function, and then we come back and you will see that the `y` variable is changed and the `x` variable is not.

The C version of this: we have `x = 42`, `y = 43`, and then when we call `funk`, we say we're going to pass in `x` and then `&y`, which is the address of `y`. If you go back to the very first example in Section 5.1, we're passing in a number which we're actually passing in by value, but the value is the address. Inside the function, we take `a` and then a pointer to `b` (`pb`), and we say that `a` is just an integer and `pb` is an address of an integer. By adding the little asterisk there, the address where it's at has been passed by value, but using that value we can dereference it and get to the thing. We say `a = 1` and we say `*pb = 2`—that says store 2 as an integer into the location pointed to by `pb`. When you come back, the second parameter will have been changed; `y` will have been changed and `x` will not be changed.

If we take a look at a few other languages—here we have the C code again—Python (1989) doesn't have the notion of pass by reference, and so one of the things that I think is an excellent compromise that is the case in Python is the notion of returning a tuple—not just a single value but a tuple return. That way we could if we really wanted to get back a value more than one value, we could return a tuple, and then in the main program we assign the tuple. If we really wanted `x` and `y` to change from inside the function, we could do so by just explicitly saying the function is going to return two values and we're going to change them both.

If we look at PHP (1994), we see a very elegant—I think—approach. Now whenever you look at PHP, you got to realize the dollar sign is just part of the variable name; that's just the first character of all variables in PHP. What we do inside a function is we say `&$b` which is the second parameter, `$b`, and we're expecting to change it. You'll note that we don't change the syntax inside the function: `$b = 2; $a = 1;` the syntax doesn't change. When we make the call `funk($x, $y)`, we don't change that either, and yet call by reference works. If you look at all these examples, other than the weird dollar sign convention, I would say that the simplest and most elegant is probably the PHP implementation because we don't have to do anything inside the function except "I'm planning on changing this."

C# (much later, 2000) has this notion of `ref` which is somewhat a throwback to Pascal, but also it's the Ampersand thing. One thing I like about it is inside the C# function you have to kind of agree—the calling code saying `ref x` is in a sense agreeing that it is aware that `x` is likely to be changed by that function—that's call by reference. We're in a C class, so Ampersand and asterisk are how we do it. Again, that's just—it's really quite straightforward inside a C code as long as you are very good at understanding what the asterisk and Ampersand do in C.

Another important thing that's easily understood with a very simple bit of code is pointer arithmetic. The key to pointer arithmetic is that a pointer to an integer is different than a pointer to a character. Now, both these pointers are the same size because they are an address, and addresses are all the same size. But if you add one to a character pointer, that actually adds one to the address, and if you add one to an integer pointer, then it adds four. That's because each integer takes four characters. When you're doing increments and subtracts, when they are pointers, it increments based on the type of the thing that's pointed to. A pointer is not just a pointer; it's a pointer to a thing with a type, and when you're incrementing and decrementing, the type that's being pointed to is more important than the fact that it's a pointer. It goes up and goes down, but it doesn't always just go up and down by one.

Pointers are not integers. If you go back to Chapter 2, there was from the book a table of the sizes of things. If you look in the PDP-11, integers are 16 bits; Honeywell 6000, 36 bits; IBM 370, 32 bits; Interdata 8/32, 32 bits. I've added a line to this that tells the number of bits in addresses in these systems, and you can see if you compare the `int` numbers to the address numbers that in all the cases except the PDP-11, the integer is larger than the address, which means that there is extra space in the address and we can almost treat addresses as unsigned integers. The PDP-11 is a little weird in that 16 to 32 is a range of delivered computers over the years, and not all computers had full memory and not all applications use the entire memory of the entire computer. Most of the time, you can conveniently put an address into an integer and then get that address back out and not have truncated that address or messed it up. Treating pointers as integers almost works, and the longer ago in history, the more likely it did work. Addresses are generally positive numbers that often start from zero; sometimes heap numbers come down and sometimes stack numbers go up or whatever, but most computers did not come with the maximum memory installed, and if you're a multi-user computer, you didn't give all the system's memory to every application, and we tended to use very little memory in applications—we were very careful about it. It just never ran into the problem of our memory address not fitting into integers.

In the early '70s, applications could get away with having a function that returned an address, return it as an integer, and then copy it into a pointer without conversion. By the early '80s, the notion of a `void` pointer gave us a way to have a generic address that is a pointer to something we don't know what type it is, because all addresses are addresses but what they point to is different. If you take a look at the `alloc` function, which we'll play with a lot more in the next chapter, `alloc` says, "Oh, give me 42 bytes and give it back to me as a pointer—give me a pointer to 42 new bytes that you just allocated." In the early '70s, `alloc` returned an `int`, but then we would cast it to whatever type we wanted. We would say `alloc(42)` would give us an address that'd be an integer, but then we cast it to an `int *` which is a no-loss cast, and then we would store it. By the time in the 1978 K&R book, we tended to call it a `char *` because the 42 is how many characters we're going to allocate, and then you would take the pointer to a character and cast it to a pointer to an integer. `alloc(42)` would give us 14 integers. In modern C, we have this `void *` pointer, which basically says, "Look, `alloc` is going to return an address and you have to cast it to something." So `alloc(42)` returns a `void *` which is cast to an `int *` which is a lossless cast and not something that's going to confuse the compiler, and then we store it in our `int *` variable. `void`—you'll everything you'll ever touch will be using `void`. I just wanted to give you a little bit of the history of it and why `void`'s kind of not mentioned in this 1978 book.

Every time in the class I'm like, "Hey, it's time to learn about security," and everybody kind of groans like, "Oh no." Back when I taught HTML injection and SQL injection and cross-site scripting in all my previous classes, here's the classic XKCD where the mom has named their child with a bit of SQL and some single quotes and some comments. That's all fun; it's important that we as software developers are aware of how the things that we build could be corrupted by those with evil intent. So it has come time to talk about that for C. Probably the single worst security hole in all of computing history from 1950 to today—even before C was a thing—is what's called buffer overflow. It has to do with the fact that there is no sense that a string of characters has a length; it has an allocated length but it doesn't have a runtime length. When we put more data into a string than can hold the string, it just keeps on storing beyond the end of the string—it doesn't push and make a little more space. This is from the Wikipedia page where you have an eight-character string followed by a two-character integer or something, and we copy the string "excessive" which is a nine-character string (including the `\0`), and that completely overwrites by just trying to write into the string; it overwrites the `b` variable as well. That's buffer overflow—somehow we're going to push too much into this variable so that it extends where it's been allocated, and that never is detected, and then it keeps going on. It means that you can do all kinds of things with buffer overflow: you can change variables, you can turn on super user permission—who knows. You got to look at the source code, you got to carefully construct a nasty attack, but the attack vector is the fact that string array bounds are not checked when we're copying stuff in. If you write bad code or if the system writes bad code, it's just going to go wiping out memory.

It turns out that probably the worst offender of this is the `gets` function, and this was part of standard C for a long time. Here I'm creating a 15-character string array—a character array which is 15 elements—and I'm calling `gets`. The problem with `gets` is somebody's going to give us that data and it's not us, and then I print it out. The first thing you see is when I compile a bit of code that has `gets`, the compiler is upset. I have greatly simplified the errors; it just comes up with three errors, and this is a subset of one of the errors. The compiler is telling you: don't use `gets`. If you didn't hear what I said the first time, don't use `gets`. The compiler is not happy, but it's like, "You know, people write that, so we're going to run it." `a.out` starts the code. As soon as that line `gets` runs, the runtime of the C standard library, before it prompts us for the data, it actually adds a `printf` statement—it's not our `printf` statement; it's the library saying, "You really, really should not be using `gets`, and if you think this program is trustworthy, you're probably wrong." I type "Hello World" which is 11 characters—"Hello World" is 11 characters, plus that includes the 12th character which is the `\0`, and that fits into `s[15]`, a 15-element string character array in the variable `s`. The program works just fine. Then I type `a.out` again and it once again tells me, "Please don't use `gets`; you're going to be in so much trouble." Now I type in "dead" and a bunch of 'a's and 'hello' and a bunch of spaces and then "world", and it prints out "hello" and a bunch of spaces and "world", but has overwritten all kinds of unknown data after the `s[15]`. That's 25 or 30 characters, and the first 15 are in `s`, but the next 15 are somewhere else. `s` is on the stack because it's an automatic variable in `main`, and it goes wiping out the rest of the stack. It turns out that the C runtime puts things on the stack to kind of mark or to catch this overflow, and so what happens is as soon as that code finishes, it says "abort trap 6," which is basically the C runtime saying, "You know what, I'm not going to let this program proceed any further because there has been an array that got messed up." It's not that it caught the array messing up—it didn't know how long it was, it just put characters in—but what it did is I put something after the array and then it checked for it later and that got wiped out, and it's like, "Okay, you wiped out my magic little secret, and so I'm not going to let you continue." We don't want you to use `gets`. This is a buffer overflow. I can give you eventually maybe we will look at some much more complex examples of this where we try to use something like `gets` to manipulate what the program does rather than just blow the program up, but this is a very simple example of buffer overflow.

In summary, pointers are the beautiful, most beautiful part of C. They're complex, but basically pointers make it so that a high-level language can function like a low-level language. If we don't have pointers—and I mean not even kind of crappy Python ones; I mean pointers that we can look up and then dereference officially and formally and not have it be a sneaky way that we're doing it—that means you can do the things that operating systems need to do, the kinds of things that we used to write assembly language for: here's a buffer of memory, we're going to copy this buffer, we're going to do another thing, and there's another buffer and there's a linked list of all the different buffers. Understanding pointers leads you to the path of assembly language, machine language, and then ultimately hardware. You should not rush through this material. Pointers are really, really important. Everything we're going to do from now on—pointer, pointer, pointer. Just like I say "object-oriented" all the time, I'm going to say "pointer" all the time. Sections 5.7 through 5.12 are a little dense, so what I really want you to do is understand the stuff I just talked about and the corresponding sections, and Chapter 6 will be more fun because we'll be doing much more with the pointers rather than just what is a pointer.

Welcome to C Programming for Everybody. My name is Charles Severance, and this is my reading of the 1978 C programming book written by Brian Kernighan and Dennis Ritchie. At times, I add my own interpretation of the material from a historical perspective.

## Chapter 5: Pointers and Arrays

Before we start Chapter 5, a quick note from your narrator. From time to time, I have been adding some of my interpretation to this book, but I won't be adding anything to this chapter. I think that Sections 5.1 through 5.6 contain some of the most elegantly written text in the book. Concepts are clearly stated, and the examples are short, direct, and easy to understand. Pointers are the essential difference between C and any other modern programming language, so pay close attention to this chapter and make sure that you understand it before continuing. This chapter is as strong now as it was in 1978, and so without further ado, we read and listen as Kernighan and Ritchie teach us about pointers and arrays.

A pointer is a variable that contains the address of another variable. Pointers are very much used in C, partly because they are sometimes the only way to express a computation, and partly because they usually lead to more compact and efficient code than can be obtained in other ways. Pointers have been lumped with the `goto` statement as a marvelous way to create impossible-to-understand programs. This is certainly true when they are used carelessly, and it is easy to create pointers that point somewhere unexpected. With discipline, however, pointers can also be used to achieve clarity and simplicity. This is the aspect that we will try to illustrate.

### 5.1 Pointers and Addresses

Since a pointer contains the address of an object, it is possible to access the object indirectly through the pointer. Suppose that `x` is a variable (say an `int`) and that `px` is a pointer, created in some as-yet unspecified way. The unary operator `&` gives the address of an object, so the statement:

```c
px = &x;
```

assigns the address of `x` to the variable `px`; `px` is now said to "point to" `x`. The `&` operator can be applied only to variables and array elements; constructs like `&(x+1)` and `&3` are illegal. It is also illegal to take the address of a `register` variable.

The unary operator `*` treats its operand as the address of the ultimate target and accesses that address to fetch the contents. Thus if `y` is also an `int`:

```c
y = *px;
```

assigns to `y` the contents of whatever `px` points to. So the sequence:

```c
px = &x;
y = *px;
```

assigns the same value to `y` as does `y = x`.

It is also necessary to declare the variables that participate in all of this:

```c
int x, y;
int *px;
```

The declaration of `x` and `y` is what we have seen all along. The declaration of the pointer `px` is new: `int *px;` is intended as a mnemonic; it says that the combination `*px` is an `int`—that is, if `px` occurs in the context `*px`, it is equivalent to a variable of type `int`. In effect, the syntax of the declaration for a variable mimics the syntax of expressions in which the variable might appear. This reasoning is useful in all cases involving complicated declarations. For example:

```c
double atof(), *dp;
```

says that in a particular expression `atof()` and `*dp` have values of type `double`. You should also note the implication in the indirection declaration that a pointer is constrained to point to a particular kind of objects.

Pointers can occur in expressions. For example, if `px` points to the integer `x`, then `*px` can occur in any context where `x` could:

```c
y = *px + 1;
```

sets `y` to one more than `x`:

```c
printf("%d\n", *px);
```

prints the current value of `x`; and:

```c
d = sqrt((double) *px);
```

produces in `d` the square root of `x`, which is coerced into a `double` before being passed to `sqrt`.

Expressions like `y = *px + 1`—the unary operators `*` and `&` bind more tightly than arithmetic operators, so this expression takes whatever `px` points at, adds one, and assigns it to `y`. We will return shortly to what `y = *(px + 1)` might mean.

Pointer references can also occur on the left side of assignments. If `px` points to `x`, then:

```c
*px = 0;
```

sets `x` to zero, and:

```c
*px += 1;
```

increments it, as does:

```c
(*px)++;
```

The parentheses are necessary in this last example; without them, the expression would increment `px` instead of what it points to, because unary operators like `*` and `++` are evaluated right to left. Finally, since pointers are variables, they can be manipulated as other variables can. If `py` is another pointer to `int`, then:

```c
py = px;
```

copies the contents of `px` into `py`, thus making `py` point to whatever `px` points to.

### 5.2 Pointers and Function Arguments

Since C passes arguments to functions by call-by-value, there is no direct way for the called function to alter a variable in the calling function. What do you do if you really have to change an ordinary argument? For example, a sorting routine might exchange two out-of-order elements with a function called `swap`. It's not enough to write:

```c
swap(a, b);
```

where the `swap` function is defined as (this is sample source code on page 91 of the textbook):

```c
swap(x, y)
int x, y;
{
    int temp;

    temp = x;
    x = y;
    y = temp;
}
```

Because of call-by-value, `swap` can't affect the arguments `a` and `b` in the routine that called it. Fortunately, there is a way to obtain the desired effect: the calling program passes pointers to the values to be changed. The call is:

```c
swap(&a, &b);
```

Since the operator `&` gives the address of a variable, `&a` is a pointer to `a`. In `swap` itself, the arguments are declared to be pointers, and the actual operands are accessed through them. So the correct code is on page 92:

```c
swap(px, py)
int *px, *py;
{
    int temp;

    temp = *px;
    *px = *py;
    *py = temp;
}
```

One common use of pointer arguments is in functions that must return more than a single value. You might say that `swap` actually returns two values—the new values of its arguments. As an example, consider a function `getint` which performs a free-format input conversion by breaking a stream of characters into integer values, one integer per call. It has to return the value that it found, or an `EOF` signal when there is no more input. These values have to be returned as separate objects, for no matter what value is used for `EOF`, that could also be a value of the integer. One solution, which is based on the input function `scanf` that we will describe in Chapter 7, is to have `getint` return `EOF` as its function value when it finds end-of-file, and any other returned value signals a normal integer; the numeric value of the integer it found is returned through an argument, which then must be a pointer to an integer. This organization separates the end-of-file status from the returned numeric value.

The following loop fills an array with integers by calls to `getint`:

```c
for (n = 0; n < size && getint(&v) != EOF; n++)
    array[n] = v;
```

Each call sets `v` to the next integer found in the input. Notice it is essential to write `&v` instead of `v` as the argument to `getint`; using plain `v` is likely to cause an addressing error, since `getint` believes that it's been handed a valid pointer.

`getint` is an obvious modification to `atoi` which we wrote earlier. The sample code is on page 93 of the textbook:

```c
#include <stdio.h>

getint(pn)
int *pn;
{
    int c, sign;

    while ((c = getch()) == ' ' || c == '\n' || c == '\t')
        ;   /* skip whitespace */
    sign = 1;
    if (c == '+' || c == '-') {
        sign = (c == '+') ? 1 : -1;
        c = getch();
    }
    for (*pn = 0; c >= '0' && c <= '9'; c = getch())
        *pn = 10 * *pn + c - '0';
    *pn *= sign;
    if (c != EOF)
        ungetch(c);
    return(c);
}
```

Throughout `getint`, `*pn` is used as an ordinary `int` variable. We have also used `getch` and `ungetch` as described in Chapter 4, so the one extra character that must be read can be pushed back down to the input.

### 5.3 Pointers and Arrays

In C, there is a strong relationship between pointers and arrays—strong enough that pointers and arrays should really be treated simultaneously. Any operation which can be achieved by array subscripting can also be done with pointers. The pointer version will in general be faster, but at least to the uninitiated, somewhat harder to grasp immediately.

The declaration:

```c
int a[10];
```

defines an array `a` of size 10—that is, a block of 10 consecutive objects named `a[0]`, `a[1]`, ..., `a[9]`. The notation `a[i]` means the element of the array `i` positions from the beginning. If `pa` is a pointer to an integer, declared as:

```c
int *pa;
```

then the assignment:

```c
pa = &a[0];
```

sets `pa` to point to the zeroth element of `a`; that is, `pa` contains the address of `a[0]`. Now the assignment:

```c
x = *pa;
```

will copy the contents of `a[0]` into `x`.

If `pa` points to a particular element of array `a`, then by definition `pa+1` points to the next element, and in general `pa-i` points to `i` elements before, and `pa+i` points to `i` elements after. Thus if `pa` points to `a[0]`:

```c
*(pa+1)
```

refers to the contents of `a[1]`, `pa+i` is the address of `a[i]`, and `*(pa+i)` is the contents of `a[i]`. These remarks are true regardless of the type of the variables in the array `a`. The definition of adding one to a pointer (and by extension all pointer arithmetic) is that the increment is scaled by the size of the storage of the object that is pointed to. Thus in `pa+i`, `i` is multiplied by the size of the objects that `pa` points to before being added to `pa`.

The correspondence between indexing and pointer arithmetic is evidently very close. In fact, a reference to an array is converted by the compiler to a pointer to the beginning of the array; the effect is that the array name is a pointer expression. This has quite a few useful implications. Since the name of an array is a synonym for the location of the zeroth element, the assignment `pa = &a[0]` can also be written as:

```c
pa = a;
```

Rather more surprising, at least at first sight, is the fact that a reference to `a[i]` can also be written as `*(a+i)`. In evaluating `a[i]`, C converts it to `*(a+i)` immediately; the two forms are completely equivalent. Applying the operator `&` to both parts of this equivalence, it follows that `&a[i]` and `a+i` are also identical: `a+i` is the address of the `i`-th element beyond `a`. On the other side of this coin, if `pa` is a pointer, expressions may use it with a subscript; `pa[i]` is identical to `*(pa+i)`. In short, any array and index expression can be rewritten as a pointer and an offset, and vice versa, even in the same statement.

There is one difference between an array name and a pointer that must be kept in mind. A pointer is a variable, so `pa = a` and `pa++` are sensible operations, but an array name is a constant, not a variable; constructions like `a = pa` or `a++` or `p = &a` are illegal.

When an array name is passed to a function, what is passed is the location of the beginning of the array. Within the called function, this argument is a variable just like any other variable, and so an array name argument is truly a pointer—that is, a variable containing an address. We can use this fact to write a new version of `strlen`, which computes the length of the string. The sample code is on page 95 of the book:

```c
strlen(s)
char *s;
{
    int n;

    for (n = 0; *s != '\0'; s++)
        n++;
    return(n);
}
```

Incrementing `s` is perfectly legal, since it's a pointer variable; `s++` has no effect on the character string in the function that called `strlen`, but merely increments `strlen`'s private copy of the address. As the formal parameters in a function definition:

```c
char s[];
```

and:

```c
char *s;
```

are exactly equivalent. Which one should be written is determined largely by how expressions will be written in the function. When an array name is passed to a function, the function can at its convenience believe that has been handed either an array or a pointer and manipulated accordingly; it can even use both kinds of operations if it seems appropriate and clear.

It is possible to pass part of an array to a function by passing a pointer to the beginning of the subarray. For example, if `a` is an array:

```c
f(&a[2]);
```

and:

```c
f(a+2);
```

both pass to the function `f` the address of the element `a[2]`. Because `&a[2]` and `a+2` are both pointer expressions that refer to the third element of `a`. Within `f`, the argument declaration can read:

```c
f(array)
int array[];
{
    ...
}
```

or:

```c
f(array)
int *array;
{
    ...
}
```

So far as `f` is concerned, the fact that the argument really refers to a part of a larger array is of no consequence.

### 5.4 Address Arithmetic

If `p` is a pointer, then `p++` increments `p` to point to the next element of whatever kind of object `p` points to, and `p += i` increments `p` to point `i` elements beyond where it currently does. These and similar constructions are the simplest and most common forms of pointer or address arithmetic. C is consistent and regular in its approach to address arithmetic; its integration of pointers, arrays, and address arithmetic is one of the major strengths of the language.

Let us illustrate some of the properties by writing a rudimentary storage allocator—useful in spite of its simplicity. There are two routines: `alloc(n)` returns a pointer `p` to `n` consecutive character positions which can be used by the caller of `alloc` for storing characters; `free(p)` releases the storage thus acquired so it can later be reused. These routines are rudimentary because the calls to `free` must be made in the opposite order to the calls on `alloc`; that is, storage managed by `alloc` and `free` is a stack (last-in-first-out). The standard C library provides analogous functions which have no such restrictions, and in Chapter 8 we'll show how improved versions as well. In the meantime, however, many applications really only need a trivial `alloc` to dispense little pieces of storage of unpredictable sizes at unpredictable times.

The simplest implementation is to have `alloc` hand out pieces of a large character array, which we will call `allocbuf`. This array is private to `alloc` and `free`; since they deal in pointers and not array indices, no other routine need know the name of the array, which can be declared as `static` (external), that is, local to the source file containing `alloc` and `free` and invisible outside it. In practical implementations, the array may well not even have a name; it might be obtained by asking the operating system for a pointer to some unnamed block of storage.

The other information needed is how much of `allocbuf` has been used. We use a pointer to the next free element, called `allocp`. When `alloc` is asked for `n` characters, it checks to see if there is enough room left in `allocbuf`. If so, `alloc` returns the current value of `allocp` (i.e., the beginning of the free block) and then increments it by `n` to point to the next free area. `free(p)` merely sets `allocp` to `p` if `p` is inside `allocbuf`. This next code example is on page 97 of the textbook:

```c
#include <stdio.h>
#define NULL 0   /* pointer value for error report */
#define ALLOCSIZE 1000   /* size of available space */

static char allocbuf[ALLOCSIZE];
static char *allocp = allocbuf;   /* next free position */

char *alloc(n)   /* return a pointer to n characters */
int n;
{
    if (allocp + n <= allocbuf + ALLOCSIZE) {
        allocp += n;
        return(allocp - n);
    } else   /* not enough room */
        return(NULL);
}

free(p)   /* free storage pointed to by p */
char *p;
{
    if (p >= allocbuf && p < allocbuf + ALLOCSIZE)
        allocp = p;
}
```

In general, a pointer can be initialized just as any other variable can, though normally only meaningful values are `NULL` (discussed below) or an expression involving the address of a previously defined data of the appropriate type. The declaration:

```c
static char *allocp = allocbuf;
```

defines `allocp` to be a character pointer and initializes it to point to `allocbuf`, which is the next free position when the program starts. This could also have been written:

```c
static char *allocp = &allocbuf[0];
```

since the array name is the address of the zeroth element—whichever is more natural.

The test:

```c
if (allocp + n <= allocbuf + ALLOCSIZE)
```

checks if there's enough room to satisfy a request for `n` characters. If there is, the new value of `allocp` would be at most one beyond the end of `allocbuf`. If the request can be satisfied, `alloc` returns a normal pointer. Notice the declaration of the function itself. If not, `alloc` must return some kind of signal that there's no space left. C guarantees that no pointer that validly points to data will ever contain a zero, so a return value of zero can be used to signal an abnormal event—in this case, no space. We write `NULL` instead of zero, however, to indicate more clearly that this is a special value for a pointer. In general, integers cannot be meaningfully assigned to pointers, but zero is a special case.

Tests like:

```c
if (p >= allocbuf && p < allocbuf + ALLOCSIZE)
```

show several important facets of pointer arithmetic. First, pointers may be compared under certain circumstances. If `p` and `q` point to members of the same array, then relations like `<`, `>=`, `==`, etc. work properly. `p > q` is true, for example, if `p` points to an earlier member of the array than `q`. The relations `==` and `!=` also work. Any pointer can be meaningfully compared for equality or inequality with `NULL`, but all bets are off if you do arithmetic or comparisons with pointers that point to different arrays. If you're lucky, you get obvious nonsense on all machines; if you're lucky, your code will work on one machine but collapse mysteriously on another.

Second, we've already observed that a pointer and an integer can be added or subtracted. The construction `p+n` means the nth object beyond the one `p` currently points to. This is true regardless of the kind of object `p` is declared to point at; the compiler scales `n` according to the size of the objects `p` points to, which is determined by the declaration of `p`. For example, on the PDP-11, the factors are one for `char`, two for `int` and `short`, four for `long`, `float`, and pointer, and eight for `double`.

Pointer subtraction is also valid: if `p` and `q` point to members of the same array, `p-q` is the number of elements between `p` and `q`. This fact can be used to write yet another version of `strlen`:

```c
strlen(s)
char *s;
{
    char *p = s;

    while (*p != '\0')
        p++;
    return(p - s);
}
```

In its declaration, `p` is initialized to `s`, that is, to point to the first character in the string. In the `while` loop, each character in turn is examined until `\0` at the end of the string is found. Since `\0` is zero, and since `while` tests only whether the expression is zero, it is possible to omit the explicit test, and such loops are often written as:

```c
while (*p)
    p++;
```

Because `p` points to characters, `p++` advances `p` up to the next character each time, and `p - s` gives the number of characters advanced over—that is, the string length.

Pointer arithmetic is consistent. If we'd been dealing with floats, which occupy more storage than chars, and if `p` were a pointer to `float`, `p++` would advance to the next `float`. Thus we could write another version of `alloc` which maintains say floats instead of chars, merely by changing `char` to `float` throughout `alloc` and `free`; all the pointer manipulations automatically take into account the size of the object pointed to, so nothing else has to be altered. Other than the operations mentioned here—adding or subtracting a pointer and an integer, subtracting or comparing two pointers—all other pointer arithmetic is illegal. It is not permitted to add two pointers, or to multiply or divide or shift or mask them, or add `float` or `double` to them.

### 5.5 Character Pointers and Functions

A string constant, written as:

```c
"I am a string"
```

is an array of characters. In the internal representation, the compiler terminates the array with a `\0` character so programs can find the end. The length in storage is thus one more than the number of characters between the double quotes.

Perhaps the most common occurrence of a string constant is as arguments to functions, as in:

```c
printf("Hello, World\n");
```

When a character string appears like this in a program, access to it is through a character pointer; what `printf` receives is a pointer to the character array. Character arrays, of course, need not be function arguments. If `message` is declared as:

```c
char *message;
```

then the statement:

```c
message = "now is the time";
```

assigns `message` to a pointer to the actual characters. This is not a string copy—only pointers are involved. C does not provide any operators for processing an entire string of characters as a unit in the language.

We will illustrate more aspects of pointers and arrays by studying two useful functions from the standard I/O library to be discussed in Chapter 7. The first function is `strcpy(s, t)`, which copies the string `t` to the string `s`. The arguments are written in this order by analogy to assignment, where one would say `s = t` to assign `t` to `s`. The array version is first:

```c
strcpy(s, t)
char s[], t[];
{
    int i;

    i = 0;
    while ((s[i] = t[i]) != '\0')
        i++;
}
```

You'll note in that `while` statement that there is a copying of the actual characters as an assignment, and then the side effect of the result of that assignment is compared to the end-of-string `\0` which terminates the `while` loop.

For contrast, here is a version of `strcpy` with pointers, and this is on page 100 of the textbook:

```c
strcpy(s, t)
char *s, *t;
{
    while ((*s = *t) != '\0') {
        s++;
        t++;
    }
}
```

Because the arguments are passed by value, `strcpy` can use `s` and `t` in any way it pleases. Here they are conveniently initialized pointers which are marched along the arrays a character at a time, until the `\0` terminates. Then `t` has been copied to `s`.

In practice, `strcpy` would not be written as we showed above. A second possibility might be—and this is the third example on page 100 of the textbook:

```c
strcpy(s, t)
char *s, *t;
{
    while ((*s++ = *t++) != '\0')
        ;
}
```

This moves the increments of `s` and `t` into the test part. The value of `*t++` is the character that `t` pointed to before `t` was incremented; the postfix `++` doesn't change `t` until after this character has been fetched. In the same way, the character is stored in the old position of `s` before `s` is incremented. The character is also the value that is compared against `\0` to control the loop. The net effect is that the characters are copied from `t` to `s` up to and including the terminating `\0`. As the final abbreviation of this solving this problem, we can observe that the comparison against `\0` is redundant, so the function is often written as—and now this is the first sample code on page 101 of the textbook:

```c
strcpy(s, t)
char *s, *t;
{
    while (*s++ = *t++)
        ;
}
```

Although this may seem cryptic at first, the notational convenience is considerable and the idiom should be mastered, if for no other reason than you will see it frequently in C programs.

The second routine is `strcmp(s, t)`, which compares the character strings `s` and `t` and returns negative, zero, or positive according as `s` is lexicographically less than, equal to, or greater than `t`. The value returned is obtained by subtracting the characters at the first position where `s` and `t` disagree. This is the second example on page 101 of the textbook:

```c
strcmp(s, t)
char s[], t[];
{
    int i;

    i = 0;
    while (s[i] == t[i])
        if (s[i++] == '\0')
            return(0);
    return(s[i] - t[i]);
}
```

The pointer version of `strcmp` is the first example on page 102 of the textbook:

```c
strcmp(s, t)
char *s, *t;
{
    for ( ; *s == *t; s++, t++)
        if (*s == '\0')
            return(0);
    return(*s - *t);
}
```

Since `++` and `--` are either prefix or postfix operators, the combination of `*` and `++` and `--` occurs although less frequently. For example, `*++p` increments `p` before fetching the character that `p` points to; `*--p` decrements `p` first.

### 5.6 Pointers are Not Integers

You may notice in older C programs a rather cavalier attitude towards copying pointers. It has generally been true that on most machines, a pointer may be assigned to an integer and back again without changing it; no scaling or conversion takes place and no bits are lost. Regrettably, this has led to the taking of liberties with routines that return pointers, which are then merely passed to other routines; the requisite pointer declarations are often left out.

For example, consider the function `strsave(s)`, which copies the string `s` into a safe place obtained by a call to `alloc` and returns a pointer to it. Properly, this should be written as—this is the first example on page 103 of the textbook:

```c
#include <stdio.h>

char *strsave(s)   /* save a string somewhere */
char *s;
{
    char *p;

    if ((p = alloc(strlen(s) + 1)) != NULL)
        strcpy(p, s);
    return(p);
}
```

In practice, there would be a strong tendency—mistaken tendency, that is—to emit declarations. This is the example two on page 103:

```c
#include <stdlib.h>

strsave(s)
char *s;
{
    char *p;

    if ((p = alloc(strlen(s) + 1)) != NULL)
        strcpy(p, s);
    return(p);
}
```

This will work on many machines, since the default type for functions and arguments is `int`, and `int` and pointer can usually be safely assigned back and forth. Nonetheless, this kind of code is inherently risky, for it depends on the details of the implementation and machine architecture which may not hold for the particular compiler you use. It is wiser to be complete in all declarations; the program `lint` will warn of such constructions in case they creep in inadvertently.

### 5.7 Multi-Dimensional Arrays

In general, rectangular multi-dimensional arrays are used in computational programs like a weather simulation and were a way back in the day to write C code that could accept Fortran multi-dimensional arrays as parameters so that computational or statistical libraries could be written in C. Arrays of pointers are a mapping to the typical operating system and string manipulation use cases that are more the core of C applications. We also call these "ragged arrays" because each row can be a different length. This also works well as data is dynamically allocated in C as compared to the more static allocation approach that's typical in Fortran multi-dimensional arrays.

Now to the textbook: C provides for rectangular multi-dimensional arrays, although in practice they tend to be much less used than the arrays of pointers. In this section, we will show some of their properties. Consider the problem of date conversion—from the day of the month to the day of the year and vice versa. For example, March 1st is the 60th day of a non-leap year and the 61st day of a leap year. Let us define two functions to do the conversions: `day_of_year` converts month and day to the day of the year, and `month_day` converts the day of the year into the month and the day. Since this latter function returns two values, the month and day arguments will be pointers:

```c
month_day(1977, 60, &m, &d);
```

sets `m` to 3 and `d` to 1, which is March 1st. These functions both need the same information—a table of the number of days in each month: "30 days hath September," etc. Since the number of days per month differs for leap years and non-leap years, it's easier to separate them into two rows of a two-dimensional array than to try to keep track of what happens in February during computation. The array and the functions performing the transformations are as follows. This is example number one on page 104 of the textbook:

```c
static int daytab[2][13] = {
    {0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31},
    {0, 31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31}
};

day_of_year(year, month, day)
int year, month, day;
{
    int i, leap;

    leap = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;
    for (i = 1; i < month; i++)
        day += daytab[leap][i];
    return(day);
}

month_day(year, yearday, pmonth, pday)
int year, yearday, *pmonth, *pday;
{
    int i, leap;

    leap = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;
    for (i = 1; yearday > daytab[leap][i]; i++)
        yearday -= daytab[leap][i];
    *pmonth = i;
    *pday = yearday;
}
```

The array `daytab` has to be external to both `day_of_year` and `month_day` so they can both use it. `daytab` is the first two-dimensional array we've dealt with in C. By definition, a two-dimensional array is really a one-dimensional array, each of whose elements is also an array. Hence subscripts are written as:

```c
daytab[i][j]
```

rather than:

```c
daytab[i, j]
```

as in most languages. Other than this, a two-dimensional array can be treated much the same as in other languages. Elements are stored by rows—that is, the rightmost subscript varies fastest as elements are accessed in storage order.

An array is initialized by a list of initializers in braces; each row of a two-dimensional array is initialized by a corresponding sublist. We started the array `daytab` with a column of zero so that month numbers can run from the natural 1 to 12 instead of 0 to 11. Since space is not at a premium here, this is easier than adjusting indices.

If a two-dimensional array is to be passed to a function, the argument declaration in the function must include the column dimension; the row dimension is irrelevant, since what is passed in (as before) is a pointer. In this particular case, it's a pointer to objects which are arrays of 13 ints. Thus the array `daytab`, if it's to be passed to a function `f`, the declaration would be:

```c
f(daytab)
int daytab[2][13];
{
    ...
}
```

The argument declaration in `f` could also be:

```c
int daytab[][13];
```

since the number of rows is actually irrelevant. It could also be written as:

```c
int (*daytab)[13];
```

which says that the argument is a pointer to an array of 13 integers. The parentheses are necessary, since brackets have higher precedence than `*`. Without parentheses:

```c
int *daytab[13];
```

is an array of 13 pointers to integers, as we shall see in the next section.

### 5.8 Pointer Arrays; Pointers to Pointers

Since pointers are variables themselves, you might expect that there would be uses for arrays of pointers. This is indeed the case. Let us illustrate by writing a program that will sort a set of text lines into alphabetic order—a stripped-down version of the Unix utility `sort`. In Chapter 3, we presented a shell sort function that would sort an array of integers. This same algorithm will work, except that now we have to deal with lines of text which are of different lengths and which, unlike integers, can't be compared or moved in a single operation. We will need a data representation—a data structure—that will cope efficiently and conveniently with variable-length text lines. This is where an array of pointers enters.

If the lines to be sorted are stored end to end in one long character array (maintained by `alloc`, perhaps), then each line can be accessed by a pointer to its first character. The pointers themselves can be stored in an array. Two lines can be compared by passing their pointers to `strcmp`. When two out-of-order lines have to be swapped, the pointers in the pointer array are exchanged, not the text lines themselves. This eliminates the twin problems of complex storage management and high overhead that would go with moving the text of the actual lines.

The sorting process involves three steps: read all the lines of input, sort them, and then print them in order. As usual, it's best to divide the program into functions that match this natural division, with the `main` routine controlling things. Let us defer the sorting step for a moment and concentrate on the data structures and the input and output. The input routine has to collect and save the characters in each line and build an array of pointers to the lines. It will also have to count the number of input lines, since that information is also needed for sorting and printing. Since the input function can only cope with a finite number of input lines, it can return some illegal line count like -1 if too much input is presented. The output routine only has to print the lines in the order in which they appear in the array of pointers.

This next code segment is actually a combination of three successive sample code segments starting on page 106 of the textbook, and it's pretty complex, so you might be best—it might be best for you to see them on `www.cc4.com/code/page106`:

```c
#include <stdio.h>
#include <string.h>
#define LINES 100   /* maximum number of lines to be sorted */

main()
{
    char *lineptr[LINES];
    int nlines;

    if ((nlines = readlines(lineptr, LINES)) >= 0) {
        sort(lineptr, nlines);
        writelines(lineptr, nlines);
    } else
        printf("input too big to sort\n");
}

#define MAXLEN 1000

readlines(lineptr, maxlines)
char *lineptr[];
int maxlines;
{
    int len, nlines;
    char *p, line[MAXLEN];

    nlines = 0;
    while ((len = get_line(line, MAXLEN)) >= 0)
        if (nlines >= maxlines)
            return(-1);
        else if ((p = alloc(len)) == NULL)
            return(-1);
        else {
            line[len - 1] = '\0';   /* remove newline */
            strcpy(p, line);
            lineptr[nlines++] = p;
        }
    return(nlines);
}

writelines(lineptr, nlines)
char *lineptr[];
int nlines;
{
    int i;

    for (i = 0; i < nlines; i++)
        printf("%s\n", lineptr[i]);
}
```

At a high level, we're reading a line into an allocated automatic variable `line`, and then we are calling `alloc` to get another place to copy that line. Then we're making a copy of that line, and then we are remembering the pointer to the beginning of that line in `lineptr`. That's the essence of it.

The main new thing is the declaration for `lineptr`:

```c
char *lineptr[LINES];
```

says that `lineptr` is an array of `LINES` elements, each element of which is a pointer to a `char`—that is, `lineptr[i]` is a character pointer, and `*lineptr[i]` accesses a character. Since `lineptr` itself is an array that was passed to `writelines`, it can be treated as a pointer exactly in the same manner as our earlier examples, and the function can be written instead as—this code by the way was on page 108 example one of the textbook:

```c
writelines(lineptr, nlines)
char *lineptr[];
int nlines;
{
    while (--nlines >= 0)
        printf("%s\n", *lineptr++);
}
```

`*lineptr` points initially to the first line, but each increment of `lineptr` advances it to the next line, while `nlines` is counted down.

With input and output under control, we can proceed to sorting. The shell sort from Chapter 3 needs minor changes: the declarations have to be modified, and the comparison operation must be moved into a function. But the basic algorithm remains the same, which gives us some confidence that it will still work. And this is the second example on page 108 of the textbook:

```c
sort(v, n)
char *v[];
int n;
{
    int gap, i, j;
    char *temp;

    for (gap = n/2; gap > 0; gap /= 2)
        for (i = gap; i < n; i++)
            for (j = i - gap; j >= 0; j -= gap) {
                if (strcmp(v[j], v[j+gap]) <= 0)
                    break;
                temp = v[j];
                v[j] = v[j+gap];
                v[j+gap] = temp;
            }
}
```

We're getting an array of pointers to the beginnings of lines and how many of those pointers matter, and the rest of it is shell sort with the `strcmp` being used to do the string comparison—so it's a three-nested `for` loop with a simple `if` test in it. Since any individual element of `v` (which is a line pointer) is a character pointer, `temp` should also be one. So one can be copied to the other.

We wrote the program about as straightforwardly as possible so as to get it working quickly. It might be faster, for instance, to copy the incoming lines directly into an array made by `readlines` rather than copying them into `line` and then into a hidden place maintained by `alloc`. But it's wiser to make the first draft of something easy to understand and worry about efficiency later. The way to make this program significantly faster is probably not by avoiding an unnecessary copy of the input lines—just instead replacing the shell sort by something quicker and better like quicksort is much more likely to make a real difference.

In Chapter 1, we pointed out that because `while` and `for` loops test the termination condition before executing the loop body even once, they help to ensure that the programs will work at their boundaries—in particular, with no input. It's illuminating to walk through the functions of the sorting program, checking what happens if there is no input text at all.

### 5.9 Initialization of Pointer Arrays

Consider the problem of writing a function `month_name(n)` which returns a pointer to a character string containing the name of the nth month. This is an ideal application for an internal `static` array. `month_name` contains a private array of character strings and returns a pointer to the proper one when called. The topic of this section is how that array of names is initialized. The syntax is quite similar to the previous initializations. This is sample code from page 109 of the textbook:

```c
char *month_name(n)   /* return name of nth month */
int n;
{
    static char *name[] = {
        "illegal month",
        "January", "February", "March",
        "April", "May", "June",
        "July", "August", "September",
        "October", "November", "December"
    };

    return((n < 1 || n > 12) ? name[0] : name[n]);
}
```

The declaration of `name`, which is an array of character pointers, is the same as `lineptr` in the sorting example. The initializer is simply a list of character strings; each is assigned to the corresponding position in the array. More precisely, the characters of each string are placed somewhere else, and a pointer to them is stored in `name[i]`. Since the size of the array `name` is not specified, the compiler itself counts the initializers and fills in the correct number.

### 5.10 Pointers versus Multi-Dimensional Arrays

Newcomers to C are sometimes confused about the difference between a two-dimensional array and an array of pointers, such as `name` in the example above. Given the declarations:

```c
int a[10][10];
```

and:

```c
int *b[10];
```

the usage of `a` and `b` may be similar in that `a[5][5]` and `b[5][5]` are both legal references to a single integer. But `a` is a true array: all 100 storage cells have been allocated, and the conventional rectangular subscript calculation is done to find any given element. For `b`, however, the declaration only allocates 10 pointers; each must be set to point to an array of integers. Assuming that each does point to a 10-element array, then there will be 100 storage cells set aside plus the 10 cells for the pointers. Thus the array of pointers uses slightly more space and may require an explicit initialization step. But it has two advantages: accessing an element is done by indirection through a pointer rather than by a multiplication and an addition, and the rows of the array may be of different lengths—that is, each element of `b` need not point to a 10-element vector; some may point to two elements, others may point to 20, and some to none at all.

Although we have phrased this discussion in terms of integers, by far the most frequent use of arrays of pointers is like that shown in `month_name`—to store character strings of diverse lengths.

### 5.11 Command Line Arguments

In environments that support C, there is a way to pass command-line arguments (or parameters) to a program when it begins executing. When `main` is called to begin execution, it is called with two arguments. The first (conventionally called `argc`) is the number of command-line arguments the program was invoked with; the second (`argv`) is a pointer to an array of character strings that contain the arguments, one per string. Manipulating these character strings is a common use of multiple levels of pointers.

I would note that back in 1978, the two largest bodies of code were likely the AT&T Unix kernel itself and Unix utilities like `grep`, `ls`, or the login shell. So writing an operating system was fresh on the mind of the authors while writing this book; these topics find their way into the text of this book. In a sense, a likely second-order goal of the book was to train programmers that might learn C and then might help build and maintain Unix. The 1978 edition of this textbook fits nicely into a series of AT&T Bell Labs technical reports, like "The Portability of C Programs and the Unix System" written by Stephen C. Johnson and Dennis M. Ritchie, published in the Bell System Technical Journal, Volume 57, Number 6, Part 2, July-August 1978, Pages 2021-2048. You can see this one online if you search for it.

Back to the textbook: The simplest illustration of the necessary declarations and use is in the program `echo`, which simply echoes its command-line arguments in a single line separated by blanks. That is, if the command:

```bash
echo hello, world
```

is given, the output is "hello, world." By convention, `argv[0]` is the name by which the program was invoked, so `argc` is at least one. In the above example, `argc` is 3, and `argv[0]`, `argv[1]`, `argv[2]` are "echo", "hello,", and "world" respectively. The first real argument is `argv[1]`, and the last is `argv[argc-1]`; if `argc` is one, there are no command-line arguments after the program name. This is shown in the source code to `echo`, and this source code is on page 111 of the textbook:

```c
#include <stdio.h>
#include <string.h>

main(argc, argv)
int argc;
char *argv[];
{
    int i;

    for (i = 1; i < argc; i++)
        printf("%s%c", argv[i], (i < argc-1) ? ' ' : '\n');
}
```

Since `argv` is a pointer to an array of pointers, there are several ways to write this program that involve manipulating the pointer rather than indexing an array. Let us show two variations. And this is the example number two on page 111 of the textbook:

```c
#include <stdio.h>
#include <string.h>

main(argc, argv)
int argc;
char *argv[];
{
    while (--argc > 0)
        printf("%s%c", *++argv, (argc > 1) ? ' ' : '\n');
}
```

Since `argv` is a pointer to the beginning of an array of argument strings, incrementing it by one (`++argv`) makes it point to the original `argv[1]` instead of `argv[0]`. Each successive increment moves it along to the next argument. `*argv` is then the pointer to that argument. At the same time, `argc` is decremented; when it becomes zero, there are no arguments left to print.

Another version—the third version on page 111 of the textbook:

```c
#include <stdio.h>
#include <string.h>

main(argc, argv)
int argc;
char *argv[];
{
    while (--argc > 0)
        printf((argc > 1) ? "%s " : "%s\n", *++argv);
}
```

This version shows that the format argument of `printf` can be an expression just like any of the others. This usage is not very frequent, but worth remembering.

As a second example, let's make some enhancements to the pattern-finding program from Chapter 4. If you recall, we wired the search pattern deep into the program, and this is an obviously unsatisfactory arrangement for flexible code. Following the lead of the Unix utility `grep` (which stands for the "generalized regular expression parser"), let us change the program so that the pattern to be matched is specified by the first argument on the command line. This is example one on page 112 of the book:

```c
#include <stdio.h>
#include <string.h>
#define MAXLINE 1000

main(argc, argv)
int argc;
char *argv[];
{
    char line[MAXLINE];

    if (argc != 2)
        printf("Usage: find pattern\n");
    else
        while (get_line(line, MAXLINE) > 0)
            if (index(line, argv[1]) >= 0)
                printf("%s", line);
}
```

The basic model can now be elaborated to illustrate further pointer constructions. Suppose we want to allow two optional arguments: one says "print all the lines except those that match the pattern"; the second says "precede each printed line with its line number." A common convention for C programs is that an argument beginning with a minus sign introduces an optional flag or parameter. If we choose `-x` for "except" to signal the inversion, and `-n` "number" to request line numbering, then the command:

```bash
find -x -n the
```

with the input "now is the time for all good men to come to the aid of their party" should produce:

```txt
2: for all good men
```

Optional arguments should be permitted in any order, and the rest of the program should be insensitive to the number of arguments which were actually present. In particular, the call to `index` should not refer to `argv[2]` where a single flag argument and to `argv[1]` when there was no single flag. Furthermore, it's convenient for users if option arguments can be concatenated, as in:

```bash
find -nx the
```

Here is the program, and this program is on page 113 of the textbook, and it is complex enough that I suggest that you take a look at it at `www.cc4.com/code`. It's about 35 lines long. The commentary on the program—hopefully now you're watching looking at it—`argv` is incremented before each optional argument and `argc` is decremented. If there are no errors at the end of the loop, `argc` should be one and `*argv` should point to the pattern. Note that `*++argv` is a pointer to an argument string; `(*++argv)[0]` is its first character. A parenthesis are necessary; without them, the expression would be `*++(argv[0])`, which is quite different and wrong. An alternate valid form would be `**++argv`.

### 5.12 Pointers to Functions

In C, a function itself is not a variable, but it is possible to define a pointer to a function, which can be manipulated, passed to functions, placed in arrays, and so on. We will illustrate this by modifying the sorting procedure written earlier in this chapter so that if the optional argument `-n` is given, it will sort the input lines numerically instead of lexicographically.

A sort often consists of three parts: a comparison which determines the ordering of any pair of objects, an exchange which reverses their order, and a sorting algorithm which makes comparisons and exchanges until the objects are in order. The sorting algorithm is independent of the comparison and exchange operations, so by passing different comparison and exchange functions to it, we can arrange to sort by different criteria. This approach is taken in our new `sort`. The lexicographic comparison of two lines is done by `strcmp`, and swapping by `swap` as before. We'll also need a routine `numcmp` which compares two lines on the basis of numeric value and returns the same kind of condition indication as `strcmp` does. These three functions are declared in `main`, and pointers to them are passed to `sort`. `sort` in turn calls the functions via pointers. We have skimped on error processing for arguments so as to concentrate on the main issues. This sample code is from page 115 of the textbook:

```c
#include <stdio.h>
#include <string.h>
#define LINES 100

main(argc, argv)
int argc;
char *argv[];
{
    char *lineptr[LINES];   /* pointers to text lines */
    int nlines;
    int strcmp(), numcmp();   /* comparison functions */
    int swap();   /* exchange function */
    int numeric = 0;   /* 1 if numeric sort */

    if (argc > 1 && argv[1][0] == '-' && argv[1][1] == 'n')
        numeric = 1;
    if ((nlines = readlines(lineptr, LINES)) >= 0) {
        if (numeric)
            sort(lineptr, nlines, numcmp, swap);
        else
            sort(lineptr, nlines, strcmp, swap);
        writelines(lineptr, nlines);
    } else
        printf("input too big to sort\n");
}
```

`strcmp`, `numcmp`, and `swap` are addresses of functions; since they're known to be functions, the Ampersand operator is not necessary—in the same way that it is not needed before an array name. The compiler arranges for the address of the function to be passed.

The second step is to modify our `sort` function. And this is the first example on page 116 of the textbook:

```c
sort(v, n, comp, exchange)
char *v[];
int n;
int (*comp)(), (*exchange)();
{
    int gap, i, j;

    for (gap = n/2; gap > 0; gap /= 2)
        for (i = gap; i < n; i++)
            for (j = i - gap; j >= 0; j -= gap) {
                if ((*comp)(v[j], v[j+gap]) <= 0)
                    break;
                (*exchange)(&v[j], &v[j+gap]);
            }
}
```

The declaration should be studied with some care:

```c
int (*comp)();
```

says that `comp` is a pointer to a function that returns an `int`. The first set of parentheses is necessary; without them:

```c
int *comp();
```

would say that `comp` is a function returning a pointer to an `int`, which is a quite different thing. The use of `comp` in the line:

```c
if ((*comp)(v[j], v[j+gap]) <= 0)
```

is consistent with the declaration: `comp` is a pointer to the function, `*comp` is the function, and `(*comp)(v[j], v[j+gap])` is the call to it. The parentheses are needed so the components are correctly associated.

We've already shown `strcmp`, which compares two strings. Here is `numcmp`, which compares two strings on a leading numeric value. This is sample code from page 117 of the textbook:

```c
numcmp(s1, s2)
char *s1, *s2;
{
    double atof(), v1, v2;

    v1 = atof(s1);
    v2 = atof(s2);
    if (v1 < v2)
        return(-1);
    else if (v1 > v2)
        return(1);
    else
        return(0);
}
```

The final step is to add the function `swap`, which exchanges the two pointers. This is adapted directly from what we presented earlier in the chapter:

```c
swap(px, py)
char *px[], *py[];
{
    char *temp;

    temp = *px;
    *px = *py;
    *py = temp;
}
```

There are a variety of other options that can be added to the sorting program; some make challenging exercises.

This work is based on the 1978 C programming book written by Brian W. Kernighan and Dennis M. Ritchie. Their book is copyright All Rights Reserved by AT&T but is used in this work under fair use because of the book's historical and scholarly significance, its lack of availability, and the lack of an accessible version of the book. The book is augmented in places to help understand its right place in a historical context amidst the major changes of the 1970s and 1980s as computer science evolved from a hardware-first vendor-centered approach to a software-centered approach where portable operating systems and applications written in C could run on any hardware. This is not the ideal book to learn C programming because the 1978 edition does not reflect the modern C language. Using an obsolete book gives us an opportunity to take students back in time and understand how the C language was evolving as it laid the groundwork for a future with portable applications.

So hello, welcome to Chapter 6. In this chapter, we talk about structures, but so much more. There is a mid-chapter surprise in this book, and I'm sure that it's so surprising that it's caused a few too many people to drop out of a computer science first computer science course. That's because in Sections 6.1 through 6.4, we're learning the C language and we're learning just what a structure is—it's a simple, beautiful, elegant concept. It's a sort of a wrapper for a whole bunch of types; it groups them together so that you can create a new type, and it really at this point is the last foundational component of the core C language. Then in Section 6.5, the authors pivot to talking about data structures—that is the applications of C structures, and it's the foundational notion in computer science. It's the kind of thing where how do you build a Python dictionary in C. This is a pattern we call the "knee of the curve": things are going along just fine up to 6.4—like, oh here's a `for` loop, here's a string, here's an array, and here's even a pointer—that's not that hard, and structures are not that hard. But then when we start talking about applications of structures—what we call data structures—the way we use structures is quite a next-level thing. We're kind of leveling up.

I want you, starting from here—Chapter 6 is the last real chapter that I'm going to cover, but it is expanding because Chapter 6 is the beginning of a whole additional course: a course on data structures. I want you—if you're rushing, I want you to slow down; I want you to take your time and understand, because if you understand this, you literally have a doorway into a lot of computer science. We'll talk about recursion even by the end. Just don't rush; work on mastery. These are complex concepts; they are not natural to understand.

Before we start, I want to do something different. I want to read you a poem, one of my favorite poems from Robert Frost. I was lucky enough, fortunate enough, to be a good friend of Bob Frost, who was a grandson of Robert Frost. Bob Frost had a connection to the University of Michigan—Robert Frost has a Michigan and University of Michigan connection. I loved this poem that I'm about to read you long before I met Bob Frost, the grandson of Robert Frost. The poem I talk a lot about—and really it's one line: "Miles to go before I sleep." This is the poem called "Stopping by Woods on a Snowy Evening," and to me it speaks of the notion that journeys are not short nor easy, and it's okay to accept that. So here we go—Dr. Chuck in poetry:

Whose woods these are I think I know.
His house is in the village though;
He will not see me stopping here
To watch his woods fill up with snow.

My little horse must think it queer
To stop without a farmhouse near
Between the woods and frozen lake
The darkest evening of the year.

He gives his harness bells a shake
To ask if there is some mistake.
The only other sound's the sweep
Of easy wind and downy flake.

The woods are lovely, dark and deep,
But I have promises to keep,
And miles to go before I sleep,
And miles to go before I sleep.

The essence of this is that you have come a long way to get to 6.4 in this book, and it may feel like you've gone long enough and you should just pat yourself on the back, but after 6.4 there are miles to go before I sleep. But the good news is when you're done, you can relax. What I want you to do is take your time; things get much more complex really fast going forward, and I don't want to lose you.

Welcome to C Programming for Everybody. My name is Charles Severance, and this is my reading of the 1978 C programming book written by Brian Kernighan and Dennis Ritchie. At times, I add my own interpretation of the material from a historical perspective.

## Chapter 6: Structures

A structure is a collection of one or more variables, possibly of different types, grouped together under a single name for convenient handling. While we talk about data structures and how to use them in every language, this section is about understanding how software developers carefully control the low-level shape of their data items to solve their problems. When you first learn about the C `struct` keyword, you might think it's equivalent to a Python `dict`—a dynamic key-value store like a PHP array, Java `Map`, or JavaScript object—but nothing is further from the truth. These other languages provide us with easy-to-use data structures where all the challenging problems are solved. This chapter tells—or told—the creators of Python, PHP, Java, and JavaScript how to solve the complex problems and build convenient and flexible data structures which we now all use in those object-oriented languages. One way to look at the code in this chapter is to think of it as a lesson on how one might build Python's `list` and `dict` data structures. If the code in the chapter takes you a little while to figure out mentally, make a note of thanks for all the hard work that modern languages invest to make their high-level data structures flexible and easy to use.

Back to the textbook: The traditional example of a structure is a payroll record: an employee is described as a set of attributes such as name, address, social security number, salary, etc. Some of these in turn could be structures: a name has several components, as does an address, and even a salary. Structures help organize complicated data, particularly in large programs, because in many situations they permit a group of related variables to be treated as a unit instead of separate entities. In this chapter, we'll try to illustrate how structures are used; the programs that we will use are bigger than many others in the book but are still of modest size.

### 6.1 Basics

Let us revisit the date conversion routines of Chapter 5. A date consists of several parts such as the day, month, and year, and perhaps the day of the year and the month name. These five variables can all be placed in a single structure like this:

```c
struct date {
    int day;
    int month;
    int year;
    int yearday;
    char mon_name[4];
};
```

The keyword `struct` introduces a structure declaration, which is a list of declarations enclosed in braces. An optional name called the structure tag may follow the word `struct`, as with `date` here; the tag names this kind of structure and can subsequently be used as shorthand for the detailed declaration. The elements or variables mentioned in a structure are called its members. A structure member or tag and an ordinary (i.e., non-member) variable can have the same name without conflict, since they are always distinguished by context. Of course, as a matter of style, one would normally use the same names only for closely related objects.

The right brace that terminates the list of members may be followed by a list of variables, just as for any basic type. That is:

```c
struct { ... } x, y, z;
```

is syntactically analogous to:

```c
int x, y, z;
```

in the sense that each statement declares `x`, `y`, and `z` to be variables of the named type and causes space to be allocated for them. A structure declaration that is not followed by a list of variables allocates no storage; it merely describes a template or the shape of the structure. If the declaration is tagged, however, the tag can be used in later definitions of the actual instances of the structure. For example, given the declaration of `date` above:

```c
struct date d;
```

defines a variable `d` which is a structure of type `date`.

An external or `static` structure can be initialized by following its definition with a list of initializers for the components:

```c
struct date d = {14, 7, 1776, 186, "Jul"};
```

A member of a particular structure is referred to in an expression by a construction of the form:

```c
structure_name.member
```

The structure member operator `.` connects the structure name and the member name. To set leap from the date in structure `d`, for example:

```c
leap = (d.year % 4 == 0 && d.year % 100 != 0) || d.year % 400 == 0;
```

or to check the month name:

```c
if (strcmp(d.mon_name, "Aug") == 0) ...
```

or to convert the first character of the month name to lowercase:

```c
d.mon_name[0] = lower(d.mon_name[0]);
```

Structures may be nested. A payroll record might actually look like:

```c
struct person {
    char name[NAMESIZE];
    char address[ADDRSIZE];
    long zipcode;
    long ssn;
    double salary;
    struct date birthdate;
    struct date hiredate;
};
```

The `person` structure contains two `date`s. If we declare:

```c
struct person m;
```

then `m.birthdate.month` refers to the month of birth. The structure member operator `.` associates left to right.

### 6.2 Structures and Functions

There are a number of restrictions on C structures. The essential rules are that the only operations you can perform on a structure are to take its address with `&` and access one of its members. This implies that structures may not be assigned or copied to as a unit, and that they cannot be passed or returned from functions. These restrictions will be removed in forthcoming versions. (For instance, structures do not suffer these limitations in modern C.) However, structures and functions do work together comfortably. Finally, automatic structures (like automatic arrays) cannot be initialized; only external or `static` structures can.

This prediction was indeed accurate. Modern C compilers do support the copying of a structure with a single assignment statement. Given that a C structure is just a fixed-length block of memory, it's easy to generate machine code to copy it. A key bit to remember is that when the C structure is copied, it is done as a shallow copy: a shallow copy copies the values of the variables and the pointers in the structure, but does not make copies of any data which the pointers point to. If a structure contains other structures (i.e., not pointers to structures), then those structures are shallow-copied as well.

Back to the text: Let us investigate some of these points by rewriting the date conversion functions from the last chapter to use structures. Since the rules prohibit passing of a structure to a function directly, we must either pass the components separately or pass a pointer to the whole thing. The first alternative uses:

```c
d.yearday = day_of_year(d.year, d.month, d.day);
```

The other way is to pass a pointer. If we've declared `hiredate` as:

```c
struct date hiredate;
```

and rewritten `day_of_year`, we could then say:

```c
hiredate.yearday = day_of_year(&hiredate);
```

to pass a pointer to `hiredate` to `day_of_year`. The function has to be modified because its argument is now a pointer rather than a list of variables. This example code is on page 122 of the textbook:

```c
struct date {
    int day;
    int month;
    int year;
    int yearday;
    char mon_name[4];
};

static int daytab[2][13] = {
    {0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31},
    {0, 31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31}
};

day_of_year(pd)
struct date *pd;
{
    int i, day, leap;

    day = pd->day;
    leap = (pd->year % 4 == 0 && pd->year % 100 != 0) || pd->year % 400 == 0;
    for (i = 1; i < pd->month; i++)
        day += daytab[leap][i];
    return(day);
}
```

The declaration:

```c
struct date *pd;
```

says that `pd` is a pointer to a structure of type `date`. The notion exemplified by `pd->year`—I think I'll call that at this point `pd` right arrow—is new. If `p` is a pointer to a structure, then `p->member-of-structure` refers to the particular member. The operator `->` is a minus sign followed by a greater-than. Since `pd` points to the structure, the year member could also be referenced as `(*pd).year`, but pointers to structures are so frequently used that the `->` notation is provided both as a convenient shorthand. The parentheses are necessary in `(*pd).year` because the precedence of the structure member operator `.` is higher than the pointer lookup operator `*`. Both `->` and `.` associate left to right, so `p->q->m` and `(.birthdate).month` are `(p->q)->m` and `(.birthdate).month`.

For completeness, here is the other function `month_day` rewritten to use the structure. This is the first example on page 123 of the text:

```c
month_day(pd)
struct date *pd;
{
    int i, leap;

    leap = (pd->year % 4 == 0 && pd->year % 100 != 0) || pd->year % 400 == 0;
    pd->day = pd->yearday;
    for (i = 1; pd->day > daytab[leap][i]; i++)
        pd->day -= daytab[leap][i];
    pd->month = i;
}
```

The structure operators `->` and `.`, together with parentheses for argument lists and square brackets for subscripts, are at the top of the precedence hierarchy and thus bind very tightly. For example, given the declaration:

```c
struct { int x; int *y; } *p;
```

then:

```c
++p->x;
```

increments `x`, not `p`, because the implied parentheses are:

```c
++(p->x)
```

Parentheses can be used to alter the binding:

```c
(++p)->x;
```

increments `p` before accessing `x`, and:

```c
(p++)->x;
```

increments `p` afterward. The last set of parentheses is unnecessary.

In the same way:

```c
*p->y;
```

fetches whatever `y` points to:

```c
*p->y++;
```

increments `y` after accessing whatever it points to (just like `*s++`):

```c
(*p->y)++;
```

increments whatever `y` points to, and:

```c
*p++->y;
```

increments `p` after accessing whatever `y` points to.

### 6.3 Arrays of Structures

Structures are especially suitable for managing arrays of related variables. For instance, consider a program to count the occurrences of each C keyword. We need an array of character strings to hold the names and an array of integers to hold the counts. One possibility is to use two parallel arrays, `keyword` and `keycount`:

```c
char *keyword[NKEYS];
int keycount[NKEYS];
```

But the very fact that the arrays are parallel indicates a different organization is possible: each keyword entry is really a pair:

```c
char *keyword;
int keycount;
```

and there's an array of the pairs. The structure declaration:

```c
struct key {
    char *keyword;
    int keycount;
} keytab[NKEYS];
```

defines an array `keytab` of structures of this type and allocates storage to them. Each element of the array is a structure. This could also be written:

```c
struct key {
    char *keyword;
    int keycount;
};
struct key keytab[NKEYS];
```

Since the structure `keytab` actually contains a constant set of names, it's easiest to initialize it once and for all when it's defined. The structure initialization is quite analogous to the earlier ones; the definition is followed by a list of initializers enclosed in braces:

```c
struct key {
    char *keyword;
    int keycount;
} keytab[] = {
    "break", 0,
    "case", 0,
    "char", 0,
    /* ... */
    "unsigned", 0,
    "while", 0
};
```

These initializers are listed in pairs corresponding to the structure members. It would be more precise to enclose initializers for each row or structure in braces, as in:

```c
{"break", 0},
{"case", 0},
...
```

but the inner braces are not necessary when the initializers are simple variables or character strings and when all are present. As usual, the compiler will compute the number of entries in the array `keytab` if the initializers are present and the open bracket, closed bracket is left empty.

The keyword counting program, which begins with a definition of `keytab`, reads the input repeatedly by calling a function `getword` that fetches input one word at a time. Each word is looked up in `keytab` with a version of the binary search function we wrote in Chapter 3. Of course, the list of keywords has to be given in increasing order for this to work. Here is the first example on page 125 of the textbook:

```c
#include <stdio.h>
#define MAXWORD 20
#define LETTER 'a'

main()
{
    int n, t;
    char word[MAXWORD];

    while ((t = getword(word, MAXWORD)) != EOF)
        if (t == LETTER)
            if ((n = binary(word, keytab, NKEYS)) >= 0)
                keytab[n].keycount++;
    for (n = 0; n < NKEYS; n++)
        if (keytab[n].keycount > 0)
            printf("%4d %s\n", keytab[n].keycount, keytab[n].keyword);
}

binary(word, tab, n)
char *word;
struct key tab[];
int n;
{
    int low, high, mid, cond;

    low = 0;
    high = n - 1;
    while (low <= high) {
        mid = (low + high) / 2;
        if ((cond = strcmp(word, tab[mid].keyword)) < 0)
            high = mid - 1;
        else if (cond > 0)
            low = mid + 1;
        else
            return(mid);
    }
    return(-1);
}
```

We'll show function `getword` in a moment; for now it suffices to say it returns `LETTER` each time it finds a word and copies the word into its first argument.

The quantity `NKEYS` is the number of keywords in `keytab`. Although we could count this by hand, it's a lot easier and safer to do it by machine, especially if the list is subject to change. One possibility would be to terminate the list of initializers with a null pointer and then loop along `keytab` until the end is found, but this is more than is needed since the size of the array is completely determined at compile time. The number of entries is just the size of `keytab` divided by the size of `struct key`. C provides a compile-time unary operator called `sizeof` which can be used to compute the size of any object. The expression:

```c
sizeof(object)
```

yields an integer equal to the size of the specified object. The size is given in unspecified units called bytes, which are the same size as a `char`. The object can be an actual variable or an array or structure, or the name of a basic type like `int` or `double`, or the name of a derived type like a structure. In our case, the number of keywords is the array size divided by the size of one array element, and this computation is used in a `#define` statement to set the value of `NKEYS`:

```c
#define NKEYS (sizeof(keytab) / sizeof(struct key))
```

Now for the function `getword`: we have actually written a more general `getword` than is necessary for this program, but it is not really much more complicated. `getword` returns the next word from the input, where a word is either a string of letters or digits beginning with a letter, or a single character. The type of the object is the returned function value: it is `LETTER` if the token is a word, `EOF` if end-of-file, or the character itself if it's non-alphabetic. This sample code is on page 127 of the textbook:

```c
#define LETTER 'a'
#define DIGIT '0'

getword(w, lim)
char *w;
int lim;
{
    int c, t;

    if ((type(c = *w++ = getch())) != LETTER) {
        *w = '\0';
        return(c);
    }
    while (--lim > 0) {
        t = type(c = *w++ = getch());
        if (t != LETTER && t != DIGIT) {
            ungetch(c);
            break;
        }
    }
    *(w - 1) = '\0';
    return(LETTER);
}
```

That example code has a lot of stuff about pointers and incrementing pointers and dereferencing pointers, etc., so take a good look at that code.

Back to the text: `getword` uses the routines `getch` and `ungetch` which we wrote in Chapter 4. When the collection of an alphabetic token stops, `getword` has gone one character too far; the call to `ungetch` pushes that character back on the input for the next call. `getword` calls another function called `type` to determine the type of each individual character for input. Here is a version that's only for ASCII. This code is the second example on page 127 of the textbook:

```c
type(c)
int c;
{
    if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z'))
        return(LETTER);
    else if (c >= '0' && c <= '9')
        return(DIGIT);
    else
        return(c);
}
```

The symbolic constants `LETTER` and `DIGIT` can have any values that do not conflict with non-alphanumeric values and `EOF`; the obvious choices are `'a'` and `'0'`. `getword` can be faster if calls to the function `type` are replaced by references to the appropriate array type; the standard C library provides macros like `isalpha` and `isdigit` which operate in this manner.

### 6.4 Pointers to Structures

To illustrate some of the considerations involved with pointers and arrays of structures, let us write the keyword-counting program again, this time using pointers instead of array indices.

As an aside, I would note that it's a classic early assignment in any programming language to do a word frequency program. Here is a Python program from my Python for Everybody course to count words from an input stream:

```python
handle = open('romeo.txt', 'r')
words = handle.read().split()
counts = dict()
for word in words:
    counts[word] = counts.get(word, 0) + 1
print(counts)
```

This section in this book implements a less general word counting program in C. The code depends on several functions from earlier in the book, and the code below is pretty complex. Where the programmer only has access to low-level language without powerful and easy-to-use data types like Python's `list` or `dict`, it is likely that Guido van Rossum read this book, took a long look at this code, and designed the `dict` data structure in Python so the rest of us could write a data parsing and word frequency program in the above six lines of code without worrying about dynamic memory allocation, pointer management, string length, and a myriad of other details that must be solved when you're solving this program in C. Since Python is open source, you can actually look at the C code that implements the `dict` object in a file called `dictobject.c`; it is almost 6,000 lines of code and includes other files or utility code. Thankfully, we only have to write one line of Python to use it: `counts = dict()`. We will leave the complex bits to the C programmers that build and maintain Python. This section is not showing us how to use the Python `dict` object; rather, it is showing how one would build a `dict`-like structure using C.

Continuing with Section 6.4: Pointers to Structures.

The external definition of `keytab` does not need to change, but `main` and `binary` do need modification. This is example on page 129 of the textbook:

```c
/* pointer version of counting C keywords */
main()
{
    int t;
    char word[MAXWORD];
    struct key *binary(), *p;

    while ((t = getword(word, MAXWORD)) != EOF)
        if (t == LETTER)
            if ((p = binary(word, keytab, NKEYS)) != NULL)
                p->keycount++;
    for (p = keytab; p < keytab + NKEYS; p++)
        if (p->keycount > 0)
            printf("%4d %s\n", p->keycount, p->keyword);
}

struct key *binary(word, tab, n)
char *word;
struct key tab[];
int n;
{
    int cond;
    struct key *low = &tab[0];
    struct key *high = &tab[n-1];
    struct key *mid;

    while (low <= high) {
        mid = low + (high - low) / 2;
        if ((cond = strcmp(word, mid->keyword)) < 0)
            high = mid - 1;
        else if (cond > 0)
            low = mid + 1;
        else
            return(mid);
    }
    return(NULL);
}
```

There are several things worthy of note here. First, the declaration of `binary` must indicate that it returns a pointer to the structure type `key` instead of an integer; this is declared both in `main` and in `binary`. If `binary` finds the word, it returns a pointer to it; if it fails, it returns `NULL`. Second, all the accessing of elements of `keytab` is done by pointers. This causes one very significant change in `binary`: the computation of the middle element can no longer be simply:

```c
mid = (low + high) / 2;
```

because the addition of two pointers will not produce any kind of useful answer even when divided by two, and is in fact illegal. This must be changed to:

```c
mid = low + (high - low) / 2;
```

which sets `mid` to the point to the element halfway between `low` and `high`. You should also study the initializers for `low` and `high`; it is possible to initialize a pointer to the address of a previously defined object, and that is precisely what we have done here.

In `main`, we wrote:

```c
for (p = keytab; p < keytab + NKEYS; p++)
```

If `p` is a pointer to a structure, any arithmetic on `p` takes into account the actual size of the structure, so `p++` increments `p` by the correct amount to get to the next element in the array of structures. But don't assume that the size of a structure is the sum of the sizes of its members, because alignment requirements for different objects may potentially cause holes in the structure.

Finally, an aside on program format: when a function returns a complicated type as in:

```c
struct key *binary(word, tab, n)
```

the function name can kind of be hard to see and/or find with a text editor. Alternately, another style is sometimes used on two lines:

```c
struct key *
binary(word, tab, n)
```

The spacing is mostly a matter of personal taste; pick the form you like and hold to it.

### 6.5 Self-Referential Structures

Before we start this section, a slightly longer aside from your narrator. Up to now, I've resisted the temptation to augment the book with my own bits of code, but we have reached the single point in the book where I feel that there is too big of a conceptual leap between two sections. So I'm going to add some of my own narrative between Section 6.4 and 6.5. The rest of this chapter talks very nicely about binary trees and hash tables—both essential low-level data structures in computer science and both excellent ways to understand pointers and how C can be used to build data structures like the Python dictionary. However, the authors skipped separately describing the structure of a dynamic, dynamically constructed linked list, which is the first and foundational collection data structure in computer science and should be understood before moving to tree and hashmap structures. Linked lists form the foundation of the Python `list` object, Java `ArrayList` object, PHP numeric key arrays, and JavaScript arrays. The linked list can be dynamically extended, and items can be added in the middle efficiently as well as being pushed or popped on or off the front or back of the list. Linked lists are used also to implement queues as well as other aspects of operating systems.

I will attempt to mimic the authors' writing style in this new section of the book. I'll write some sample code using a more modern dialect of C so it's easier to run on a modern compiler.

### 6.5.1 Linked Lists (Bonus Content)

Suppose we want to read a file and print the file in reverse order. We don't know how many lines will be in the file before reading the file, so we can't simply use an array of pointers to strings and character arrays like `lines`. In a sense, we need a dynamic array that grows as we encounter new lines. When we reach the end of the file, we then just loop through our stored lines from the end to the beginning so we can print them out in reverse order.

One solution is to make a data structure called a doubly linked list of character strings. In addition to each line of data, we will store a pointer to the previous line and the next line, as well as a pointer to the first item (we'll call this the head of the list) and the most recent item we've added to the list (which we will call the tail of the list). We will see a singly linked list as part of the hashmap data structure in a following section. A singly linked list can only be traversed in a forward direction; a doubly linked list can be traversed either forwards or backwards.

Given that our linked list of strings will keep expanding as we get new lines, we avoid hardcoding array sizes like `#define MAXLEN 1000` in the previous chapter. We were building a program to sort a file. Going back to the description of a line in our doubly linked list, it is clearly a structure with three components:

```c
struct lnode {
    char *text;
    struct lnode *prev;
    struct lnode *next;
};
```

This recursive definition of `lnode` might look chancy, but it's actually quite correct. It is illegal for a structure to contain an instance of itself, but `struct lnode *prev` declares `prev` to be a pointer to an `lnode`, not an `lnode` itself.

We'll write this code in a more modern C dialect using modern memory allocation and I/O routines provided by the standard C library. This code is on page 130 of the textbook, available at `www.cc4.com/code`:

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#define MAXLINE 1000   /* length of a line, not number of lines */

struct lnode {
    char *text;
    struct lnode *prev;
    struct lnode *next;
};

/* print the lines in reverse */
int main()
{
    struct lnode *head = NULL;
    struct lnode *tail = NULL;
    char line[MAXLINE];

    while (fgets(line, MAXLINE, stdin) != NULL) {
        char *save = (char *) malloc(strlen(line) + 1);
        strcpy(save, line);

        struct lnode *new = (struct lnode *) malloc(sizeof(struct lnode));
        new->text = save;
        new->next = NULL;
        new->prev = tail;
        tail = new;
        if (head == NULL)
            head = new;
    }

    /* print it all out */
    for (struct lnode *current = tail; current != NULL; current = current->prev)
        printf("%s", current->text);
}
```

Interestingly, if we wanted to print the list in forward order, or if we did have only a singly linked list, our loop would look as follows:

```c
for (struct lnode *current = head; current != NULL; current = current->next)
    printf("%s", current->text);
```

In general, we use the variable names `head`, `tail`, and `current`, as well as `next` and `prev` (or similar names), when writing code that builds or uses a linked list, so other programs will quickly understand what we are talking about. After a while, reading a `for` loop to traverse a linked list becomes as natural as reading a `for` loop that progresses through a sequence of numbers.

### 6.5.2 Binary Trees

Suppose we want to handle the more general problem of counting the occurrences of all the words in some input. Since the list of words isn't known in advance, we can't conveniently sort it and use a binary search. Yet we can't do a linear search for each word that arrives to see if it's already been seen—the program would take forever (more precisely, what is the expected running time? It would grow quadratically with the number of input words). How can we organize the data to cope efficiently with a list of arbitrary words?

Our solution is to keep the set of words seen so far sorted at all times by placing each word into its proper position in the order as it arrives. This shouldn't be done by shifting the words in a linear array, though—that takes too long. Instead, we will use a data structure called a binary tree. The tree contains one node per distinct word. Each node contains:

- a pointer to the text of the word
- a count of the number of occurrences of the word
- a pointer to the left child node
- a pointer to the right child node

No node may have more than two children; it might have only zero or one. The nodes are maintained so that any node in the left subtree contains only words that are less than the word at the node, and the right subtree contains only words that are greater. To find out whether a new word is already in the tree, one starts at the root and compares the new word to the word stored in that node. If they match, we found it. If the new word is less than the tree word, the search continues down the left; otherwise, the right child is searched. If there's no child in the required direction, then the word is not in the tree, and in fact the proper place for it to be is the missing child. This search process is inherently recursive, since the search from any node uses a search from one of its children. Accordingly, recursive routines for inserting and printing will be the most natural.

Going back to the description of a node: it is clearly a structure with four components:

```c
struct tnode {
    char *word;
    int count;
    struct tnode *left;
    struct tnode *right;
};
```

This recursive declaration of a node might look chancy, but actually it's quite correct. It's illegal for a structure to contain an instance of itself, but `struct tnode *left` declares `left` to be a pointer to a `tnode`, not a `tnode` itself.

The code for the whole program is surprisingly small, given the handful of supporting routines that we've already written: `getword` to fetch input and `alloc` to provide space for squirreling the words away. The `main` routine simply reads words with `getword`, installs them in the tree with `tree`. This is the first example on page 131 of the textbook:

```c
#include <stdio.h>
#define MAXWORD 20
#define LETTER 'a'

main()
{
    struct tnode *root, *tree();
    char word[MAXWORD];
    int t;

    root = NULL;
    while ((t = getword(word, MAXWORD)) != EOF)
        if (t == LETTER)
            root = tree(root, word);
    treeprint(root);
}
```

`tree` itself is straightforward. A word is presented by `main` to the top level (root) of the tree. At each stage, that word is compared to the word already stored at the node, and is percolated down either to the left or right subtree by a recursive call to `tree`. Eventually, the word either matches something already in the tree (in which case the count simply is incremented) or a null pointer is encountered, indicating the node must be created and added to the tree. If a new node is created, `tree` returns a pointer to it, which is installed in the parent node. This is the example on page 132 of the textbook:

```c
#include <string.h>

struct tnode {
    char *word;
    int count;
    struct tnode *left;
    struct tnode *right;
};

struct tnode *tree(p, w)   /* install w at or below p */
struct tnode *p;
char *w;
{
    struct tnode *talloc();
    char *strsave();
    int cond;

    if (p == NULL) {   /* new word */
        p = talloc();
        p->word = strsave(w);
        p->count = 1;
        p->left = p->right = NULL;
    } else if ((cond = strcmp(w, p->word)) == 0)
        p->count++;   /* repeated word */
    else if (cond < 0)   /* lower, go to left */
        p->left = tree(p->left, w);
    else   /* greater, go to right */
        p->right = tree(p->right, w);
    return(p);
}
```

That's a bit of code—it's not much, and it's beautiful. Recursion is happening. The `return(p);` at the very end is really, really important because we're kind of always overriding it, but we're okay. The overriding works its way back up to the recursion because it's recursive—it's using pointers where we go back.

Back to the text: Storage for the new node is fixed by a function called `talloc`, which is an adaptation of the `alloc` we wrote earlier. It returns a pointer to a free space suitable for holding a tree node; we'll discuss this more in a moment. The new word is copied to a hidden place by `strsave`; the count is initialized, and the two children are made null. This part of the code is executed only at the edge of the tree when a new node is being added. We have unwisely (for a production program) omitted error checking on the values returned by `strsave` and `talloc`.

`treeprint` prints the tree in left subtree order: at each node, it prints its left subtree (all the words less than this word), then the word itself, then the right subtree (all the words greater). If you feel shaky about recursion, draw yourself a tree and print it with `treeprint`—it's one of the cleanest recursive routines you can find. This example code is on page 133 of the textbook:

```c
treeprint(p)
struct tnode *p;
{
    if (p != NULL) {
        treeprint(p->left);
        printf("%4d %s\n", p->count, p->word);
        treeprint(p->right);
    }
}
```

Again, I agree with the authors: that is one of the cleanest and most beautiful and most applicable uses of recursion that you will probably ever see in all your—I'm not a fan of recursion in all use cases, but you really can't do this any other way.

Back to the text: As a practical note, if the tree becomes unbalanced because the words don't arrive in random order, the running time of the program can grow too fast. As a worst case, if the words are already in order, this program does an expensive simulation of linear search. There are generalizations of the binary tree—notably 2-3 trees, AVL trees, and balanced binary trees—which do not suffer from this worst-case behavior, but we will not describe them here.

Before we leave this example, it's also worth a brief digression on a problem related to storage allocators. Clearly, it's desirable that there only be one storage allocator in a program even though it allocates different kinds of objects. But if one allocator is to process requests for, say, pointers to `char`s and pointers to `struct tnode`s, two questions arise. First, does it meet the requirement of most real machines that objects of certain types must satisfy alignment restrictions (for example, integers must often be located at even addresses)? Second, what declarations can cope with the fact that `alloc` necessarily returns different kinds of pointers?

Alignment requirements can generally be satisfied easily at the cost of some wasted space, merely by ensuring the allocator always returns a pointer that meets all alignment restrictions. For example, on the PDP-11, it is sufficient that `alloc` always returns an even pointer, since any type of object may be stored at an even address; the only cost is a wasted character on odd-length requests. Similar actions are taken on other machines. Thus the implementation of `alloc` may not be portable, but its usage is. The `alloc` of Chapter 5 does not guarantee any particular alignment; in Chapter 8 we'll show how to do the job right.

As an aside, by now you know that when the authors mentioned the PDP-11, they are sharing some aspects of the challenge of making C work on previous-generation computers with short memory words and small amounts of memory, and at the same time making them work well on the incoming generation of computers with larger words and more memory. The research, thought, and care that went into making sure the C code was portable across multiple generations of computer hardware is on display in the previous paragraph.

The question of the type declaration for `alloc` is a vexing one for any language that takes its type checking seriously. In C, the best procedure is to declare that `alloc` returns a pointer to `char` and then explicitly coerce the pointer into the desired type with a cast. Therefore, if `p` is declared as:

```c
char *p;
```

then:

```c
(struct tnode *) p;
```

converts it into a `tnode` pointer expression. Thus `talloc` is written as:

```c
struct tnode *talloc()
{
    return((struct tnode *) alloc(sizeof(struct tnode)));
}
```

This is more than is needed for current compilers, but represents the safest course for the future.

I would add that these concerns that the authors mention in this section are also nicely resolved in modern C compilers. In the ANSI C version of C, they introduced the notion of the `void` type. The `void` type indicates the lack of a type, much like `NULL` is used to indicate not a valid pointer. In 1978, because the `char` type was generally the most native type on any system, it was often used as the generic pointer needed to return memory from an allocation function. In modern C, we use pointers to `void` and then cast the returned pointer to be a pointer to whatever structure or other data we just allocated. If we were writing the `alloc` routine in this book using modern C, it would return a pointer to `void`; the 1978 version is:

```c
char *alloc();
```

and the modern version is:

```c
void *alloc();
```

We've left the book alone—we haven't used `void` throughout the book—but it is a testament to the foresight of the authors that all the pointer casting code in this book still works today, the same regardless of whether the memory allocation functions return `char` or `void` pointers to the allocated data.

### 6.6 Table Lookup

As an aside, in this section we finish our quick tour of the implementation of the three core data structures in computer science: one, the linked list; two, the tree; and three, the hashmap as described in this section. A singly linked list is also part of a hashmap implementation, so you can compare it to the doubly linked list code introduced in the earlier bonus section 6.5.1. This section is worth understanding well because not only is it an excellent review of pointers and structures, but also because one of the most common questions on a face-to-face programming interview is "draw a hashmap on the whiteboard and explain how it works." This is an easy question if you study and understand this section of the book, and almost impossible if you have not. In some ways, this section is the most intricate data structure that's described in the book; it is why it is so popular in coding interviews. Chapters 7 and 8 talk about lots of practical things like input/output of the Unix operating system; elegant data structures and their use are core concepts in computer science. Understanding them highlights the difference between a good programmer and a computer scientist. In a sense, understanding how a hashmap works is the secret handshake of computer science, and it is the secret handshake because of this book and this section of this book written back in 1978 and used in a course that the person interviewing you may have taken when they were in college. Hashmaps were difficult for them to understand back then, and so if you understand the concept, then you must be solid. I hope you pay close attention to this section and remember the handshake.

Back to the text: In this section, we will write the innards of a table lookup package as an illustration of more aspects of structures. This code is typical of what might be found in the symbol table management routines of a macro processor or a compiler. For example, consider the C `#define` statement. When a line like:

```c
#define YES 1
```

is encountered, the name "YES" and the replacement text "1" are stored in a table. Later, when the name "YES" appears in a statement like:

```c
inword = YES;
```

it must be replaced by 1. There are two major routines that manipulate the names and replacement texts: `install(s, t)` records the name `s` and the replacement `t` in the table; `lookup(s)` searches for `s` in the table and returns a pointer to the place where it was found, or `NULL` if it wasn't there.

The algorithm used is a hash search. The incoming name is converted to a small positive integer, which is then used to index into an array of pointers. An array element points to the beginning of a chain of blocks describing the names that have that hash value; if it is `NULL`, then no names have hashed to that value. A block in the chain is a structure containing pointers to the name, the replacement text, and the next block in the chain. A `NULL` next pointer marks the end of the chain:

```c
struct nlist {
    char *name;
    char *def;
    struct nlist *next;
};
```

The pointer array is just:

```c
#define HASHSIZE 100
static struct nlist *hashtab[HASHSIZE];
```

The hashing function, which is used by both `lookup` and `install`, simply adds up the character values in the string and forms the remainder modulo the array size. This is not the best possible algorithm, but it has the merit of extreme simplicity:

```c
hash(s)
char *s;
{
    int hashval;

    for (hashval = 0; *s != '\0'; )
        hashval += *s++;
    return(hashval % HASHSIZE);
}
```

As an aside, hashing functions are one of the foundational notions in computer science. Hashing functions are used for everything from high-performance in-memory structures, organizing databases, data digital signing, network packet checksums, security algorithms, and much more. The above text is a really great example of a really simple hashing function. You should understand this simple presentation well so that when you encounter a more complex implementation or use of hashing, you can fall back on this text to understand that at its core, hashing is a very simple concept. So much of this chapter is a succinct example of some of the most powerful concepts in computer science. Please don't look at the eight lines of code above and think "I got that" and just jump to the next bit. This chapter is showing you the way of the master programmer. Wax on, wax off. Be patient, slow down, and enjoy your time here.

Back to the text: The hashing process produces a starting index in the array `hashtab`. If the string is to be found anywhere, it will be in the chain of blocks beginning there. The search is performed by `lookup`. If `lookup` finds the entry already present, it just returns a pointer to it; if not, it returns `NULL`. Here's the code:

```c
struct nlist *lookup(s)
char *s;
{
    struct nlist *np;

    for (np = hashtab[hash(s)]; np != NULL; np = np->next)
        if (strcmp(s, np->name) == 0)
            return(np);
    return(NULL);
}
```

`install` uses `lookup` to determine whether the name installed is already present. If so, the new definition must supersede the old one; otherwise, a completely new entry is created. `install` returns `NULL` if for any reason there's no room for a new entry:

```c
struct nlist *install(name, def)
char *name, *def;
{
    struct nlist *np, *lookup();
    char *strsave(), *alloc();
    int hashval;

    if ((np = lookup(name)) == NULL) {   /* not found */
        np = (struct nlist *) alloc(sizeof(struct nlist));
        if (np == NULL)
            return(NULL);
        if ((np->name = strsave(name)) == NULL)
            return(NULL);
        hashval = hash(np->name);
        np->next = hashtab[hashval];
        hashtab[hashval] = np;
    } else   /* already there */
        free(np->def);   /* free previous definition */
    if ((np->def = strsave(def)) == NULL)
        return(NULL);
    return(np);
}
```

Again, this code is pretty intricate—it's really both the hash table and a singly linked list going on at the same time, so take a close look at this on page 136 of the book. `strsave` merely copies the string given its argument to a safe space obtained by a call to `alloc`; we've showed this code in Chapter 5. Since calls to `alloc` and `free` may occur in any order and since alignment matters, the simple version of `alloc` is just not adequate here; see more in Chapters 7 and 8.

As an aside, one of the reasons that the authors make vague forward-looking statements when they talk about dynamic memory is that large-scale memory management in a programming language is still a subject of active research 40 years later. Back in 1978, it was absolutely not a settled topic. You can see this when the authors build a simple non-production memory allocation scheme with their own `alloc` and `free` routines backed by a fixed-length static `extern` array of characters. Dynamic allocation is essential to writing competent programs, but it is likely that the production-grade dynamic memory support was still somewhat non-portable when the book was written, so they use simple self-contained implementations in this book. Modern dynamic memory support is through the `malloc`, `calloc`, and `free` functions in the standard library. These functions request dynamic memory blocks from the operating system and manage those areas on behalf of your C code. On Unix and Unix-like systems, the memory allocation layer asks the underlying operating systems for blocks of memory through the `sbrk` interface. Even with virtual memory, programmers must carefully manage their use of dynamically allocated memory because memory is never unlimited.

### 6.7 Fields

When storage space is at a premium, it may be necessary to pack several objects into a single machine word. One especially common use is a set of single-bit flags in applications like compiler symbol tables. Externally imposed data formats such as interfaces to hardware devices also often require the ability to get at pieces of a word.

As an aside, we are going to go now from low-level programming to even lower-level programming. The Unix operating system is written in C, and Unix needs to have, for example, an implementation of the Internet Protocol so it can be connected to the internet. One of the most important internet protocols is the Transmission Control Protocol (TCP). In order to implement TCP, you need to send very precisely formatted data across the network. The data is very tightly packed in order to save precious network bandwidth. The exact format of a TCP header is described in the TCP Wikipedia page. If you look at the header, you will find that bits 96 through 99 TCP expects a 4-bit integer that defines the data offset. Exactly what this data means is less relevant unless you're actually writing the TCP implementation, but it does demonstrate that we need to control our data layout at times on a bit-by-bit basis. This section covers how we can use `struct` to build up a TCP header in C, which can be parsed and set without using masking and shifting operations with hard-coded numbers. The section below is simpler than constructing a valid TCP header using a carefully packed `struct`, but it does lay the groundwork for these more complex situations.

Now back to the text: Imagine a fragment of a compiler that manipulates a symbol table. Each identifier in a program has certain information associated with it, for example, whether or not it's a keyword, whether or not it's external and/or static, and so on. The most compact way to encode such information is a set of one-bit flags in a single `char` or `int`. The usual way this is done is to define a set of masks corresponding to the relevant bit positions, as in:

```c
#define KEYWORD 01
#define EXTERN 02
#define STATIC 04
```

The numbers, of course, must be powers of two so that the shifting works. Then accessing the bits becomes a matter of bit-fiddling with shifting, masking, and complementing operators, which were described in Chapter 2. Certain idioms appear frequently:

```c
flags |= EXTERN | STATIC;   /* turns on the EXTERN and STATIC bits */
flags &= ~(EXTERN | STATIC);   /* turns them off */
if ((flags & (EXTERN | STATIC)) == 0) ...   /* true if both bits are off */
```

Although these idioms are readily mastered, as an alternative, C offers the capability of defining and accessing fields within a word directly rather than by bitwise logical operators. A field is a set of adjacent bits within a single `int`. The syntax of field definition and access is based on structures. For example, the symbol table `#define`s above could be replaced by the definition of three fields:

```c
struct {
    unsigned is_keyword : 1;
    unsigned is_extern : 1;
    unsigned is_static : 1;
} flags;
```

This defines a variable called `flags` that contains three one-bit fields. The number following the colon represents the field width in bits. The fields are declared `unsigned` to emphasize that they are really unsigned quantities. Individual fields are referenced as `flags.is_keyword`, `flags.is_extern`, etc., just like other structure members. Fields behave like small unsigned integers and may participate in arithmetic expressions just like other integers. Thus the previous examples may be written much more naturally:

```c
flags.is_extern = flags.is_static = 1;   /* turn the bits on */
flags.is_extern = flags.is_static = 0;   /* turn them off */
if (flags.is_extern == 0 && flags.is_static == 0) ...   /* test them */
```

A field may not overlap an `int` boundary; if the width would cause this to happen, the field is aligned to the next `int` boundary. Fields need not be named; unnamed fields (with a colon and width only) are used for padding. The special width 0 may be used to force alignment to the next `int` boundary.

There are a number of caveats that apply to fields. Perhaps the most significant: fields are assigned left to right on some machines and right to left on others, reflecting the nature of different hardware. This means that although fields are quite useful for maintaining internally defined data structures, the question of which end comes first has to be carefully considered when picking apart externally defined data. Other restrictions to bear in mind: fields are unsigned; they may only be stored in `int`s (or equivalently `unsigned`); they are not arrays; and they do not have addresses, so the `&` operator cannot be applied to them.

### 6.8 Unions

A union is a variable which may hold (at different times) objects of different types and sizes, with the compiler keeping track of size and alignment requirements. Unions provide a way to manipulate different kinds of data in a single area of storage without embedding any machine-dependent information in the program. For example, again from a compiler symbol table, suppose constants may be integers, floats, or character pointers. The value of a particular constant must be stored in a variable of the proper type, yet it is most convenient for table management if the value occupies the same amount of storage and is stored in the same place regardless of its type. This is the purpose of a union—to provide a single variable which can legitimately hold one of several types.

As with fields, the syntax is based on structures:

```c
union u_tag {
    int ival;
    float fval;
    char *pval;
} uval;
```

The variable `uval` will be large enough to hold the largest of these three types, regardless of the machine it is compiled on; the code is independent of hardware characteristics. Any one of these types may be assigned to `uval` and then used in expressions, so long as the usage is consistent: the type retrieved must be the type most recently stored. It is the responsibility of the programmer to keep track of what type is currently stored in a union; the results are machine-dependent if something is stored as one type and extracted as another.

Syntactically, members of a union are accessed as `union_name.member` or `union_pointer->member`, just as for structures. If the variable `utype` is used to keep track of the current type stored in `uval`, then one might see code as:

```c
if (utype == INT)
    printf("%d\n", uval.ival);
else if (utype == FLOAT)
    printf("%f\n", uval.fval);
else if (utype == STRING)
    printf("%s\n", uval.pval);
else
    printf("bad type %d in utype\n", utype);
```

Unions may occur in structures and arrays, and vice versa. The notation for accessing a member of a union in a structure (or vice versa) is identical to that for nested structures. For example, in the structure array defined by:

```c
struct {
    char *name;
    int flags;
    int utype;
    union {
        int ival;
        float fval;
        char *pval;
    } uval;
} symtab[NSYM];
```

the variable `ival` is referred to as `symtab[i].uval.ival`, and the first character of the string `pval` by `*symtab[i].uval.pval`.

In effect, a union is a structure in which all the members have offset zero; the structure is big enough to hold the widest member, and the alignment is appropriate for all types in the union. As with structures, the only operations currently permitted on unions are accessing a member and taking the address. Unions may not be assigned to, passed to functions, or returned by functions. Pointers to unions can be used in a manner identical to pointers to structures.

As an aside, the above limitations on unions are just no longer accurate. Like structures, modern C compilers can assign the contents of a union to another union variable; you can also pass unions into functions by value and receive a union as the return type of a function. The storage allocator in Chapter 8 shows a union can be used to force a variable to be aligned on a particular kind of storage boundary.

### 6.9 `typedef`

C provides a facility called `typedef` for creating new data type names. For example, the declaration:

```c
typedef int Length;
```

makes the name `Length` a synonym for `int`. The type `Length` can be used in declarations, casts, etc., in exactly the same ways `int` can:

```c
Length len, maxlen;
Length *lengths[];
```

Similarly, the declaration:

```c
typedef char *String;
```

makes `String` a synonym for `char *` (a character pointer), which then may be used in declarations like:

```c
String p, lineptr[LINES], alloc();
```

Note that the type being declared in a `typedef` appears in the position of a variable name, not right after the word `typedef`. Syntactically, `typedef` is like the storage class `extern`, `static`, etc. We've used uppercase letters in these examples to emphasize the names.

A more complicated example: we could make `typedef`s for the tree node shown earlier in the chapter:

```c
typedef struct tnode {
    char *word;
    int count;
    struct tnode *left;
    struct tnode *right;
} Treenode, *Treeptr;
```

This creates two new type keywords: `Treenode`, which is a structure, and `Treeptr`, which is a pointer to the structure. Then the routine `talloc` could become:

```c
Treeptr talloc()
{
    return((Treeptr) alloc(sizeof(Treenode)));
}
```

It should be emphasized that a `typedef` declaration does not exactly create a new type in any sense; it merely adds a new name for some existing type. Nor are there any new semantics; variables declared this way have exactly the same properties as variables whose declarations are spelled out explicitly. In effect, `typedef` is like `#define`, except that since it's interpreted by the compiler, it can cope with textual substitutions that are beyond the capabilities of the C macro preprocessor. For example:

```c
typedef int (*PFI)();
```

creates the type `PFI` to mean "pointer to a function returning an integer," which can be used in contexts like:

```c
PFI strcmp, numcmp, swap;
```

in the sort program in Chapter 5.

There are two main reasons for using `typedef` declarations. The first is to parameterize a program against portability problems. If `typedef`s are used for the data types which may be machine-dependent, only the `typedef`s need to change when the program is moved. One common situation is to use `typedef` names for various integer quantities and then make an appropriate set of choices of `short`, `int`, and `long` for each host machine. The second purpose of `typedef`s is to provide better documentation for a program—a type called `Treeptr` may be easier to understand than one declared only as a pointer to a complicated structure. Finally, there's always the possibility that in the future, a compiler or some other program (such as `lint`) may make use of the information contained in `typedef` declarations to perform some extra checking on the program.

This work is based on the 1978 C programming book written by Brian W. Kernighan and Dennis M. Ritchie. Their book is copyright All Rights Reserved by AT&T but is used in this work under fair use because of the book's historical and scholarly significance, its lack of availability, and the lack of an accessible version of the book. The book is augmented in places to help understand its right place in a historical context amidst the major changes of the 1970s and 1980s as computer science evolved from a hardware-first vendor-centered approach to a software-centered approach where portable operating systems and applications written in C could run on any hardware. This is not the ideal book to learn C programming because the 1978 edition does not reflect the modern C language. Using an obsolete book gives us an opportunity to take students back in time and understand how the C language was evolving as it laid the groundwork for a future with portable applications.

Hello and welcome to Object-Oriented Patterns: A Historical Perspective. We're going to cover a number of different things in this lecture. First, we're going to do a bit of review of object orientation from previous courses. Then we're going to take a look at historical perspective across a bunch of different programming languages. The important part about that is that object orientation is a concept; it's not just a syntax. By looking at different syntaxes, we'll have a better understanding of the underlying concept. Then what we're going to do is we'll look at how one might have used C to build object-oriented support into a language like say Python, for example, or C++. Then we're going to look at building a Python string class in C, a Python list class in C, and then a Python dictionary class in C, sort of showing how C is also the foundation of most modern object-oriented languages.

If you take a look at the other courses that I've taught, I have been teaching object orientation. If you've taken my courses, I have been teaching you object orientation for a long time. One of the things you'll notice is that I just keep coming back to it. If you look at Python for Everybody, Chapter 14 is about object orientation. I claim that Django for Everybody is really a class and object orientation because Django itself is a collection of cooperating objects—you create Django applications by creating objects that are being sent messages, which is very much a purely object-oriented concept. I cover object-oriented JavaScript particularly because JavaScript is a little bit different; I cover that in both Django for Everybody and in Web Applications for Everybody. We're going to take a look at all these different syntaxes of object orientation and then we're going to try to build our own objects, but in a non-object-oriented language—i.e., C.

I am not going to teach you object orientation in this lecture. I am going to do a very, very brief review. Mostly what I wanted you to know was terminology. The most important terminology is a class. A class is not an object; it's a template to make objects. It's like the cookie cutter in the cookie methodology. An attribute is some data that you can contain in each instance of the class, and a method is some code like a function that operates within the context of the instance of the class. The object is a particular instance of the class stamped out from the class. You have one class, then you have many, many instances.

If you do a user-defined class in Python, you see that we have a special keyword `class` (which is different than `def`), and within it we have attributes and methods. The methods look like functions, but in particular, the methods inside of a class always have this first parameter which by convention we call `self`. You could call it literally anything else, but if you did, people would be confused because the convention is so strong that `self` is always the first parameter of every method inside a Python class. It is the instance. Then we can look at attributes like `self.x` and `self.y` and assign them in this case to the `x` and `y` from the call.

We have a couple of methods like `dump`—again, `dump` itself is a zero-parameter method, but it always has the instance. We look within it; we can say `self.x` and `self.y` and look at all the attributes. We can use the `id` function, which we learned in the last chapter—it's kind of like an address lookup function in Python. We have a little method called `origin` which takes the distance from our point to the origin and takes the square root of the sum of the squares of the two sides of the triangle.

If we then get out of the class definition and move into the actual code, we call `pt = Point(4,5)`. That is how we call the constructor—`Point` is the class name, and then the parameters to the constructor are 4 and 5. In that example, `Point.dump`—that's the `dump` method inside a `Point`, and you can pass the parameter `pt`, which is the instance. So `pt` ends up being the instance of this point object. But the more common syntax is to not use the class name and the method name and explicitly pass `self` in, but instead in the next line we see `print(origin)` and then `pt.origin`. `pt.origin` is expanded to `Point.origin`, and then the first parameter is kind of added on, which is `pt`—the instance. I've got `del(pt)`, and that is the destructor. In Python, the destructor would get run automatically at the end of the program, so in this case that destructor is a little bit redundant.

Now I want to take a bit of a historical look at object orientation. If you've seen any of my other classes, I try to put the programming languages that we're learning in context. These are the common programming languages like Python, PHP, JavaScript, and now we're teaching C. The idea is you can see that the language C has been the inspiration for virtually all of the modern languages that we use today and that I've taught you. Python—while the syntax of Python doesn't look like C, Python has been inspired. We see things like formatted printing that talks directly to the underlying C implementation because CPython (not every Python, but the CPython that we normally use) is written in C. C has been profoundly influential in the syntactical evolution of procedural programming languages.

If we think about object orientation, the inspiration and evolution of object orientation really took sort of a different path through a bunch of languages that you may or may not have seen or heard. The oldest language on this is Fortran in 1955, and ALGOL 60—ALGOL 60 was inspired by Fortran, but the better thing to say is that ALGOL 60 was created in spite of Fortran. Fortran was loved by some and not loved by others, and ALGOL 60 is more what the computer scientists of the day in 1960 decided. There's a series of languages that were popular in computer science but not necessarily popular in general-purpose programming, like Simula 67, which took a lot of the object-oriented ideas from ALGOL 60, and Pascal, which is a procedural language—another language that I learned in the '70s when I was going to school. ALGOL and Simula were languages that were mostly procedural but had object-oriented concepts in them.

I always think of the most object-oriented languages as Smalltalk. It's not necessarily the first one, but it feels like it's the one that developed the notion of object orientation the most. It really took inspiration from an earlier language which was Lisp. Lisp was an early 1960s interpreted language. Lisp was often thought of as the foundations of artificial intelligence. Scheme in 1975 was a direct derivative of Lisp, inspired by Lisp—kind of the next generation of Lisp 15 years later—and it had a bunch of object-oriented concepts in it as well. You can kind of see where the object-oriented notions were evolving kind of independently from the preferred syntax.

In the '70s, when C came along, it really changed the way we think of syntax, and so it inspired C++, Java, JavaScript, C#, and PHP. But what happened is each of these things took different inspiration from different object orientation. There's really almost independent inheritance of where the inspiration for the language came from versus where the inspiration for the object-oriented pattern came from. The biggest thing that you see is C++, which is early '80s, took its inspiration both from Simula and from C. It was a hybrid language that tried to take the object-oriented notations from Simula and layer them on top of the procedural syntax of C.

Another interesting thing is Python in 1991 was quite aware of C++. PHP in 1995 was not at all object-oriented; it wasn't object-oriented till 2000. Python was object-oriented in sort of almost 1991-92 because the computer scientists of the day were quite aware of these kinds of things, and Python sort of implemented object orientation almost as soon as Python was implemented. I really like the object orientation in Python. PHP implemented non-object-oriented '95 but then added objects in 2000. Java took a lot of inspiration from C++; Java was trying to be the next C++, and so it's got a lot from C, it's got a lot from C++. C# was inspired by C++ and Java. JavaScript is kind of like the outlier. JavaScript even though it came out in 1995 and was very much informed by Java, it took its object-oriented pattern more from Scheme, which is a more pure object orientation rather than an object-oriented layer. JavaScript among all of these things that we'll look at is sort of the outlier in terms of its object approach, and if you've taken classes for me in the past I've mentioned that before because JavaScript has first-class functions and the way you create things, etc., etc.

We're going to take a look at some of these object-oriented implementations over time.

It was highly collaborative in the sense that this was a group of—you make up a number—30-ish people who were all interested in much the same kinds of things, although with tentacles off into theoretical computer science, math, and so on, physical sciences kind of thing. But mostly a lot of us at least were basically software people. Bjarne came to Bell Labs I think in 1979 after getting his PhD at Cambridge, and he was interested in simulation—he knew Simula in particular, which was one of the very first object-oriented languages—and he wanted to do simulation, but C was kind of the language that people used at Bell Labs. What he did was to try and take some of the good ideas from Simula, in particular class ideas, and put that on top of C. For a long time, the implementation of C++ was basically translate C++ into C and then you could run it anywhere. It's one of many pragmatic engineering decisions that Bjarne made: it's hard to get people to buy into a new language if they have to carry an enormous amount of infrastructure and support and other baggage with it, whereas if it's one more program that then fits perfectly into your existing environment as a language, as libraries, and all the rest of it, much easier.

C went through a period of evolution—well, it's still evolving—but starting there in the very early 1980s, '81, something like that, the two languages were very much together because we're all in this one group. Bjarne fit comfortably in this corridor in this building, and he certainly knew C inside out and then was developing this new language that ran on top of it that stressed C compilers. That was useful because the code that his preprocessor generated was astonishing, and I think some of the ideas in C++ then retrofitted back into C, in particular the obvious one of how you declare the arguments for a function—that was better. A handful of other things. For a while, the two languages—you could say that C was a pretty close perfect subset of C++. I think that's evolved in both directions and so it's less true now than it was, but for a long time you could take a C program and just run it through a C++ compiler and it would work.

There's a general observation that people write code differently than computers write code, and so machine-generated code tends to stress in particular the compiler or the language for which you're generating. In the C++ to C example, you were generating incredibly deeply nested constructs of one sort or another—parentheses that made Lisp look tame—and then very convoluted pointer kinds of computations as well, function pointers, all kinds of stuff. It was definitely a stress test, and also generating things that had odd sizes and so on that were not expected or at least paths that had maybe not been thoroughly tested in a given compiler.

I think a lot of people did not think that C++ was right in some sense. It had various warts, blemishes, and so on. Many of those were again direct result of Bjarne's engineering judgment: if you want this thing to take off, the more culturally compatible it is, the more likely it will do that. If you make something that's wildly different, people are going to kind of ignore you. Some of the syntactic problems of C++ that are still with us are you know the same syntactic problems that C usually has for quite a while. When I was trying to teach C++ to people, I would show them the translation that goes from a C++ object into C, and it's basically just pointers into structures with the compiler kind of keeping the names apart so you don't have to think about them. Seeing that translation, you could see how object-oriented programming could be done at essentially no overhead because it's just structure pointers and funny function names and you can pass function pointers around. It was all pretty well behaved, and I think that helped me understand what was going on in C++ and object-oriented programming and so on. I think in modern languages, Python is a fine example of that; there's an incredible amount of magic going on there, and I don't quite know how it's done as well as it is—I mean I can sort of imagine, but the mechanisms to make some of those things, list comprehensions with lambdas in them—how the heck does that work?

I was trying to characterize what is C++ particularly useful for, what did I actually build it for, and what is its strength today after almost 30 years of evolution. Where is the limits to where it is? The way I see it, there's a core domain for C++ and that's what you would call traditional systems programming, but that's not the right term because it's just a style of language and a style of programming. I go a little bit further. I said, "What is it that requires the kind of services that C++ has? What is the sum of all these applications I've been dealing with? Where did it work and where was it essential?" I came up with the phrase "infrastructure." I roughly define it as "if it breaks, somebody gets hurt or somebody gets ruined." These are the kind of foundational things in our systems that must work for the system, for society to work.

The question I'm trying to phrase is: what matters in those areas? I've come up with some notions of compact data structures, very strongly typed interfaces for maintaining ability and for minimizing errors, a heavier emphasis on algorithms or random code because we need reliability, we need the stuff to be comprehensible, analyzable. We want to make sure that it's actually correct. The paper I was writing come from that kind of thinking: what is the right style and what are the supports for that style we need for infrastructure software, for software that must be dependable. We can get real examples: the kernels of some of the modern operating systems, the basics of our phone system, the brakes in my car. How do we make that dependable? How do we make sure that the space probes don't get the logical equivalent of the blue screen of death halfway to Mars, where we can't send a repairman? How do we make sure that they actually go into the right orbits? JPL lost a probe of Mars because two groups had communicated nicely they thought, but in fact one of them spoke Imperial measures and the other one spoke the SI system, the MKS system, and the result was a mis-navigation that sent more than 500 million worth of equipment into the wrong orbit—not a good idea. It was the work of 200 good engineers' lifetimes' work down the drain, and that could have been avoided by an ever-so-slight improvement in the interfaces between the parts of that program. Things like that I'm interested in.

There's a core area where I think the facilities for C++ are—they're not perfect, the kind of things I would like, the kind of things I work on are essential. Then there's a huge gray area where you have choices—they can help in my opinion but they're not essential. Then you have areas where it probably is unsuitable to apply that kind of stringency and technique. I mean I want to essentially get 100% reliability; if I'm putting up a small application for my own use or if somebody is trying to push out a little cute web app, they don't need that kind of reliability, and maybe what I'm talking about in terms of programming is not for them. But I think the really important thing here is to realize that there are different techniques, different languages that apply to different areas, and we have to recognize this. We can't have a single language for everybody, a single technique of using that language for everybody. We can't have a single tool chain or single kind of system. From there we can go a little bit further: we probably don't need the same kind of training for education for the engineer, software developer, or whatever that is building infrastructure—say the mechanism that automatically updates the software on a cell phone—has to have a different education, different knowledge, different training from the one that makes a little game, because the one can actually destroy a whole day or a whole week for millions of people by a little slip; maybe even somebody gets hurt if the 911 calls don't get through. Bad things happen, and it's not just the software that runs on it; it's the update software, it's anything in the chain of safety-critical issues that has to be dealt with. But somebody doing that has to think differently from somebody who writes a little application maybe to make a couple of bucks quickly. There's nothing wrong with that, but they have to think different. As a matter of fact, if you apply this very stringent engineering-oriented thinking to little commercial apps, you'll probably be a year late to market and it will be irrelevant. On the other hand, if you took the attitude of "first to market is the only thing that happens" and apply it to the steering wheel of my car, no—that's not a good idea. These people have to think different, and the way you get people to think differently is to give them different educations. We don't have an ANSI standard programmer, and we shouldn't have. If we did, we should have several. I think the field has to in some sense clean up its act before somebody else comes in and tries to clean it up for us.

This notion that you can sort of make your own constants and have the suffixes after the constants—is that a feature that you added at some intermediate stage or is that simple sort of operator overloading? We were observing that we're getting a whole zoo of little suffixes out of the various fundamental types. The `u` suffix is for `unsigned` and `l` is for `long`, I think, and I can't remember them all anymore. We thought you can do anything in C++ but you can't make your own little suffix. I had observed separately that there were techniques that were effective except that people would not use them because the notation was too ugly. The units example is one of those—you've been able to do everything in the units example I showed not quite as elegant, but you can do everything showed for the last 10 years. Libraries have been available—there was a nice one from Fermilab—nice places and nice people again—but it wasn't used as much as it should because the users didn't believe in the notation; they didn't like it.

We were looking at how can you basically clean up people's source code, how can we make code look the way it would look in an ideal language, how can we make code look much as it does in the textbooks. The units sample is simply a way of getting your code to look the way the equations look in your physics textbook. We know how to avoid that Mars Climate Orbiter problem—everybody had been taught it in physics in high school: first make sure your units match, then do the detailed calculation. So why didn't people do it? It was too cumbersome and it was too ugly when they did it, or too costly if they used runtime techniques. Together with friends, we thought this problem was worth addressing, tried to figure out what solutions we had, went through several evolutions. I think the last finishing touches was done by David, and it's now standard. This is one of the features that is not shipping widely today, but wait a year and that example will probably run on your computer too.

Are there other kind of examples where you've let people from within a class create their own literals beyond sort of suffixes? When I started out C++, I provided constructors which allows you to construct objects of a certain type from arguments, and that has been very effective. People have used constructors as if they were literals, but they weren't—there was a runtime cost. The first thing we did with C++0x (C++11) was we introduced constant expressions as a more fundamental unit; this was work between me and my colleague Gabriel Dos Reis. We have `constexpr` functions that can be evaluated at compile time, and we have `constexpr` for types so that you can use type programming at compile time. This is very important in the high-performance computing and in the embedded systems world. That was what we did to address that constant expression evaluation is much more general, much easier to use, and more pretty in C++11 at an earlier versions. That just strengthens the direction we've gone before. You could write `complex(1,2)` to make a complex number in C++ in 1984; today you can write the same thing and have the complex number created at compile time and therefore say put in ROM—I don't know why you would want a complex number on ROM, but you might want a point, which is the same thing: `point(1,2)`. Now you still have to write `point` or `complex`. The other thread of thinking in C++ work was to generalize and make safer the initialization, and it happens that if you know the type you need—like you have a function returning a complex number—you can simply write `{1, 2}` and it says, "Oh, 1 comma 2 is supposed to make you a complex number," and it will make a complex number and return it. If you happen to be at compile time, you'll do that at compile time. Things work together: you get better notation, you get better performance, and anything you can do at compile time works even better in a concurrent system because you can't get a race condition on a constant if it's been calculated before the program starts—you can't get threading problems.

Open curly means "find a constructor for the thing that I'm about to put this in." Yes, it looks at where the destination is and it says, "Is there a two-parameter constructor or a three-parameter constructor or whatever?" Or if it's just a `struct`, it'll take the first element and put in the first element and second—it does it for a `struct` as well. Oh yeah, see, I should—I haven't played in C++ in a while—that's a great idea. It's called uniform initialization. It initializes if it can, and if there's any ambiguity, it finds the ambiguity. If you're in a context where you're calling a function and the target could be a point or a complex number, it's "tough luck, go tell me." The error checking has actually been improved—C++11 is slightly better at finding bugs than C++98 was.

I come from the school of philosophy that says that the compiler is your best friend when you generate code, when you build programs. To make it your best friend, you actually have to have more types. If everything is an integer, well, what can the type system help you? It can't. If everything is a floating-point number, it can't tell you whether it's Imperial or SI units, and you get bugs. You need typed interfaces, and for that you need to be able to build cheap types basically and flexible types that are easy to use, simple. We worked from `complex(1,2)` to `(1,2)` to `{1,2}`, and the type is optional, only needed when it's needed. Finally, we can now write if we wanted to `1+2i`—define `i` as the unit for the imaginary parts—and you get complex arithmetic without ever saying `complex`; it's down in the definition of the `i` suffix.

We're going to take a look at some of these object-oriented implementations over time. I've already talked about the Python inspiration. Python and C++ in the early days—because at least Python we kind of know—C++ is 1980, Java '95, JavaScript '95, PHP 2000, and C# 2001.

Here's the example that I showed you before—talked about it before. You have a constructor `__init__` with `self` as the first parameter. `self.x`—the key thing is `self` is by convention; `self` is not a language construct. It just so happens that the first parameter of method calls is the instance, and we almost exclusively use the word `self` for that. That is a very early 1991 implementation of an object-oriented syntax on top of a mostly procedural language.

If we take a look at C++: C++ was initially implemented as a preprocessing pass, and it sort of did one-for-one textual transformations. `class` was not a keyword in the language; `public`—that's not a keyword in the C language. There was syntactic transformation that transformed it into C and then run it through the C compiler. This is pretty elegant, and you can absolutely see how Python was inspired by C++. So `class Point {`—`double x, y;` are the attributes, and the constructor (by convention) is the exact—it's a function that has no type; the constructor is the exact same name as the class. In this case I've got `Point` with an uppercase 'P', and then the constructor parameters come in. Now the interesting thing is as you have to declare as `double x, y` as the attribute variables, and then within the function you can think of the `double x, y` as almost like `extern` scope—they're global across all functions. You have this weird thing where you can't have a parameter like you could in Python—you can't have a parameter the same name as an instance variable or you'll be confused. You'll notice I called the `xc` and `yc` as my parameter variables so that I know that those are parameters in the constructor, and so I can copy `xc` into `x` and `yc` into `y`. If you look at the `dump` code, you see like you don't have to say `self.x`; you just say `x` and `y` because `x` and `y` are doubles—they're instance variables as it were. The same is true in the `origin` function—that's returning the square root of `x^2 + y^2`. You don't have to have `self` or `this` or anything else.

If we take a look at the main program: on that first line, `Point pt(4.0, 5.0);`—we are both allocating a point instance and calling the constructor and setting it up. Then we use the dot syntax: `pt.dump();` to dump it out, and then we can call `pt.origin();` and that will return us a double. You'll see this sort of dot syntax that becomes pretty common in every language that comes afterwards.

Let's take a look at Java. Recall that Java was inspired both by C and C++ and really wanted to be like the super language. You see that it looks a lot like C++ but it does introduce the concept of `this` so that it scopes the external variables that are the instance variables. You access an instance variable by saying `this.x` and `this.y` rather than just `x` and `y`. I think it's actually more elegant this way. We say `public class Point` and then `double x, y` which are the instance variables, and then the constructor is using the C++ convention of `Point` with no type—`double x, double y` are the two parameters. `this.x = x; this.y = y;`. I like this better because the `this` using `this` does not keep me from having to make weird function parameter variable names; I can make them what I want to be. `this` is the way that we contextualize that. If we look at the `dump` method, we see the use of `this`—and this is not just by convention; this is a language element, so `this` is the pointer. You'll see from the output it actually prints out the class that it is and some kind of reference like ID-like thing. Java actually if you start printing objects out, it tells you what its type and what instance it is—it's not necessarily an address but it probably is related to the address somehow. Then we print out `this.x` and `this.y`. If we look at the `double origin` method, we see it's `this.x * this.x + this.y * this.y`. You see the sort of use of `this` throughout.

If we look at the main program, we see `Point pt = new Point(4.0, 5.0);`—this is where we see the use of this `new` operator where you're saying, "Look, call the constructor." I like this—I like the sense that you're calling the constructor on purpose, you're not calling it implicitly. You end with `pt` as the instance of this object. For me, this feels pretty good. `pt.dump()` is a good example of calling a method within the instance, and `pt.origin()` is similar.

If we take a look at JavaScript—and recall that JavaScript is the weird one. JavaScript did not take its inspiration from C++; C++'s syntax was kind of influenced by the fact that it was initially a preprocessor to the language C, and some computer scientists would think that that's a rather impure way to think about object orientation. When JavaScript was created, the idea was to be more pure in object orientation, and so the concept of first-class functions—because it has first-class functions, there is no `class` keyword. The `class` keyword was really useful when it was a preprocessor. The thing that JavaScript does take is the concept of `this`. The interesting thing is if you look at everything on the screen from `function Point` to the closed curly brace—this is the constructor. The constructor constructs everything; it constructs the attribute variables and it actually constructs all the methods as well. If we look at the line `this.party = function() { ... }`, we are setting an attribute variable to source code. This is an anonymous function—there's no name to the function. That's a JavaScript thing; it's a first-class function thing. We are basically not running that function with the two lines of `this.x = this.x + 1` and `console.log`; those lines aren't running—they're being compiled, and then the code to execute that is being assigned into the attribute variable `party`. You can literally later print out `this.party` and you will see the source code to that function. The same is true for `this.dump`—it's an assignment statement—and similarly `this.origin`. Within those methods, you see `this.x` and `this.y`, which is taken directly from Java. We also see the concept of `new` in `pt = new Point(4.0, 5.0)`; we're explicit. I like this—I like the idea of saying, "Please call the constructor from the Point class and pass these two variables in." Then we see the C++ inspired syntax of `pt.dump()` to call a method in the `pt` instance, and `pt.origin()` to call a method in the instance.

If we look at PHP—the key to PHP was PHP is a procedural language when it was created in '94, and it became an object-oriented language in PHP 4 and then 5. It was late to the party, so it could be inspired by everything—by JavaScript, by Java, by C++, by Simula, by Scheme—all of those things. The PHP object orientation is pretty as a result of that. One of the things that happens in PHP is it's got some weird language syntax things in that variables have to start with a dollar sign—thank you Perl for that. The dot operator is used for concatenation in PHP, so we couldn't use the dot operator to look up instance variable or a method inside of an instance; PHP borrowed the C arrow operator `->`. The interesting thing is if you go back to pointers, the arrow operator is what you do when you have a pointer to a structure, and so in some ways that is a throwback to C in a beautiful way, because under the covers—as we shall see when we are starting to implement object orientation in C ourselves—we're going to see that pretty much we get pointers to an instance, it's a pointer to something rather than a thing. We see `$this->x = $x`; the constructor is a `__construct` function. PHP uses the single underscore and double underscore as metadata about the meaning of things, and double underscores are things you're not supposed to call; they're supposed to be private. Then we have a function `dump`, and you see the concepts of `$this` inside of `dump` and `origin`. In the main code, you see `$pt = new Point(4, 5)`—it's following the `new` from Java and others—and then we call `$pt->dump()` and then `$pt->origin()`. It pretty much works like most of the other ones except that you never use dot because dot is concatenation in PHP. I'll be honest: I love dot for concatenation except for the fact that PHP is different than every other language that I use—every other language uses `+` for concatenation of strings.

C# is 2001, so C# was inspired kind of by everything. You see that C# is clearly very C++ oriented but with some Java-ness to it. You see the `double x, y` in the class which is the two instance variables. You also see there's no use of `this`, and so you see that we have to name the parameters differently because `x` and `y` are in effect global across the entire class. Then we have `void dump()`, and we see that it's just using `x` and `y`—no need to use `this`. It's tough for me to decide which of these two ways I like better; I guess that `this` feels more explicit to me, so I like Java and JavaScript in that respect. `self` and `this`—I like `self` also. If we look at the `origin` function, we see `x * x + y * y`, and we don't need to use `this`. We again see a very Java-oriented `Point pt = new Point(4.0, 5.0); Point.dump();`—we're using the dot operator to look at instance variables and methods within the class—and then `Point.origin()`.

Now that we've looked at sort of a survey of the different kinds of object-oriented languages that are today and we can sort of see how they derived ideas from one another, now we're going to actually try to build an object in a non-object-oriented language—so we're going to build like a Python object in C.

Now what we're going to do is we're going to try to build objects in C. C doesn't have object-oriented support, so in a sense we're going to do it by writing functions and using structures and pointers, etc. We're kind of answering the question about how Python's object-oriented layer was layered on top of a C structure. We can put ourselves in the position of Guido van Rossum as he was building Python in 1991 and say, "How are we going to make this syntax work? How are we going to in C—which is underneath all of this—how can we make this syntax work?" This is just review: we got `class Point`, we got a constructor that takes two parameters, `self` is our instance pointer, and we got `dump` and `origin`. If we look at the main program, we create a new Point, call the constructor. We can see that `Point.dump`—that is the function name `dump` inside a `Point`—but then we've also got to pass the instance in, and so the shortcut syntax—`pt.origin()`—that is kind of paying more homage to the way C++ would have called methods, and then of course the `del` operator at the end.

Let's build ourselves some code in C. We are building in effect a Point object in C. We're going to just start with a structure, and the structure is going to be `Point`, and there's some instance variables—we're going to just allocate a `double x` and a `double y` inside of it. But then the methods are kind of weird. We are going to take the `del` method, the `dump` method, and the `origin` method, and we're going to define them as pointers to functions:

```c
void (*del)(struct point *self);
```

The `void` is the return type of this function; `*del` means a function named `del`—that code is not here, but this points to a function somewhere else. `struct point *self`—that's the first parameter. `struct point *self` is the fact we're going to have one parameter; it's going to be named `self` and it is a pointer to a structure. We've got something similar to `dump`; `origin` is pretty much the same except it's got a return value. That now is a structure. This is C, so the structure is going to allocate one double, two doubles (which is 8 bytes each), and then three pointers (which is 8 bytes each)—so we got 8 * 5 = 40 bytes. It's a static structure; it is exactly 40 bytes of allocation because C structures are just memory. It's not like you can sort of throw more stuff in there; you got to define it, you got to define what type it is, and it's going to allocate space.

We are going to use a naming convention for now, and we're going to create the `dump` function, and the `dump` function is going to take a `self` parameter, and we're going to name it `point_dump`—that's just a naming convention. We're going to name the first parameter as it comes into our function `self`, just like Python. We're going to print out "object point at %p" (which is the way we print a pointer out) so `self` is a pointer, `x = %f y = %f`, and then we're going to print out `self->x` and `self->y`. That kind of looks like PHP because `self` is a pointer to a structure, not a structure itself, so we use the arrow operator to both dereference `self` and then look up the attribute variable `x`. If you look at the output, you see it's "object point at" a big long hex number for the address, and `x = 4 y = 5`.

Then we have the `void point_del`—which is very similar—`struct point *self`; the first parameter to `del` is `self`, and all of the first parameters are always going to be `self` when we create these functions that we're going to treat as methods. Then we're going to `free`—that's all that's going to do is call `free` on the pointer where we originally allocated it.

Then we're going to create the `origin` method, and again take a single parameter `self`, and we're going to return the square root of `self->x * self->x + self->y * self->y`. That's going to have a return value.

Then we're going to go and do the constructor. The constructor `struct point *` is going to return a pointer to a `point`, and it's called `point_new`—we're going to sort of follow the `new` convention. It's going to take two parameters: an `x` and a `y`. The first thing we've got to do is we got to allocate the 40 bytes: `sizeof(*p)`—which is a double, a double (two doubles) and two pointers to functions—which I think I've got it right—is 40 characters. Then we're going to get that address of 40 characters back; we're going to set the `x` value to be `x` from the constructor, `y`-value to `y` from the constructor call, and then we're going to set the `dump` pointer to `&point_dump`. This is done on purpose where `point_dump` is defined earlier in the file, and `p->origin` is the same thing: `&point_origin`. In each object that we're creating, we are going to record the address of three global functions—they're named `point_*`, but these are just regular old functions in the global function namespace. We don't have namespaces; we're in C, folks. We can't sort of do that fancy stuff, so we just use a naming convention to accomplish it. When we're done with the constructor, we do `return p` so that whatever is calling us gets their instance back. `p` is the instance, but we are in the constructor allocating and filling the instance up with data, and it's just a struct—it's just 40 bytes of memory with some labels.

In the main code, we say:

```c
struct point *pt = point_new(4.0, 5.0);
```

This looks a lot like object-oriented code except it's not—we're using a struct, a pointer to a structure, and we're calling a global function called `point_new`. We just happen to have named it in a way that looks a lot like object orientation. Now what we can do is we can say `pt->dump`—which means go look up the `dump` variable inside the point object that's pointed to by `pt` and then call it—but we still have to pass in `pt` as that first parameter because that is `self`—that is the instance. `pt->dump` looks up `dump`, but then we still have to put `pt` in as a parameter. That syntax is: `pt->dump(pt);`. We're going to do the same thing for `pt->origin(pt)`. Then to clean things up, in this case we need to—well, the program is done, but you know—you need to free up allocated memory. The memory is allocated in the constructor: 40 bytes is allocated in the constructor, and then those same 40 bytes are deallocated by calling `free` in the destructor. For all intents and purposes, other than conceptually, there is no objects involved in this—there's structures, there's pointers, and there's functions. The fact that you can get a pointer to a function means that we've kind of imitated it. I look at this as how Guido van Rossum actually was facing this and thought to himself, "How am I going to figure this out? How am I going to make it look like this is object orientation?" This is probably some of the code that looked a lot like this in the early days of Python, and then there was kind of a simple syntactic transformation layer in the Python parsing to call the things with naming conventions. You can do a lot of object orientation with naming conventions, and if you recall, C++ started as a language preprocessor, and so again you could almost look at this as "How did C++ get built?" C++ had some object-oriented syntax that then transformed the OO syntax into C code that looks a lot like this—"Oh, we got some functions, the functions have naming conventions, and we create a struct and that struct has data in it but it also has pointers to functions in it, and we'll call the data the attributes and we'll call the pointers to the functions the methods, and voila, we have object-oriented programming."

Up next, we're going to actually implement the Python string class, or at least a little bit of the Python string class.

Now we're going to switch from my little Point class which is just two doubles to an actual string class. What's interesting about the Python string class is that you can extend it. We've been talking a lot about pointers and arrays, and even when you call `malloc`, you can't just keep extending things. Whereas in Python, thankfully we can just extend things: we create a string, we can append 'H' to it and print it, append "lo world" and print it, and then assign it to some other string and then print that and get its length, and we never had to allocate or deallocate any memory during this time. When you get done looking at the code, what we're going to have to do to allocate and deallocate memory, what you should be thinking is, "Wow, I'm glad I'm programming in Python. I'm glad that Guido van Rossum gave me a string class rather than a character array of fixed length—an expandable string class rather than a character array of fixed length."

We're going to create in C using our little convention of naming a string class. If we look at the code, what we're trying to do here is we're going to basically emulate the Python syntax but in C. We're going to start by making a structure `pystr`; we're going to get a pointer back; we're going to name that `x`; we're going to call the constructor `pystr_new`; we're going to `dump` it; we're going to append an 'H' to it; we're going to `dump` it again; then we're going to append a whole string (now 'H' in C is a character and "lo world" is a multi-character string, and so we're appending many characters); we're going to `dump` that; then we're going to assign it to a completely new string and then we're going to print it out like `pystr_str`—give me the string version of this object—or the length of it, and then we're going to delete it, throw it away. You can see all of the Python operations are sort of mimicked but with naming conventions in C.

One thing you'll notice here is in this main code, we never allocated any memory and we never deallocated any memory—that is within the object. Within the object, we have a responsibility to properly allocate and deallocate, but one of the interesting things here is I haven't shown you the code to do any of that, and so you don't know that, but that's cool because we can use this as long as we do a `new`, play with it, and then do a `del`—we can do stuff with it. Underneath, `pystr` does all of that memory management for us, and that's one of the beautiful things about an object-oriented approach. The syntax on the one side (in C) is pretty heavy, but the syntax on the other side (Python) is pretty light. The idea is that in Python we never had to worry about making a string too long or too short or having buffer overrun or anything like that. As we dive in, we have to realize that part of the job of this `pystr` object is to handle all memory allocation on our behalf so we as programmers can write much simpler code.

Now we are going to build the `pystr` class. We're going to create a structure called `pystr`, and in that we're going to have three things: the length of the string, how much data we've got allocated in the string, and then `char *data` is the actual character array. We have to have a character array inside of it; we're not going to let the outside code touch this character array directly. We're going to completely manage it inside this object—draw a little bubble around us. It's like, "You can do stuff, you can use my object, but I'm going to deal with everything for you, so don't mess around with my internal stuff." What we would think of is all of this `struct pystr` is sort of private. In C, we don't have a good way to force it to be private, but in the concept of object orientation, `length`, `alloc`, and `data` would be something we'd think of as private.

In our constructor, we are being asked to create a new Python string, and we're going to return a pointer to that structure when it's done. The first thing we do is we `malloc` it. `int` is usually 32 bits, so that's 4; there's probably 16 characters in `pystr`. When we do `malloc(sizeof(*p))`, that's the number 16, and so it's going to give me 16 characters. The key thing is that is not allocating the actual string data; it's just allocated 8 bytes for a pointer to the string—`*data` is a pointer—and that first `malloc` is only giving us the pointer, not the actual data. Then we just sort of set it up: we say our length of the string is zero (there's nothing in it), our allocated length of the underlying data string is 10, and then we immediately call `malloc` to get 10 characters. Now `data` is a 10-character character array, and `alloc` tells us how much we've allocated because it's our job inside this thing to keep track of that stuff. Then just to be good, we throw `\0` at the zero position in that allocated character—we don't know what the rest of them are; we just know that the first one is zero. Then we return the pointer to the structure—not the pointer to the data, the pointer to the structure. This gets called inside the main as `struct pystr *x = pystr_new();`, and when we're done we get back this cool little two pieces of data that have been dynamically allocated, and it's all ready for us to do cool stuff with: we got the struct, we've got the constructor, and then we've got the destructor which is `pystr_del`, and that again passes in `s`. Now calling `free`—if you recall, there are two allocated things: one is the `data`, which is the character array that we've got; we've got to get rid of that, and then we got to get rid of the object itself. At the end of `del`, we have given back all of the data that we've allocated. One thing important here is the order of these two statements matters a lot. When we `free(self)`, we're not supposed to access `self` anymore after that point. I'm sure there could be some data just laying in there that's not been ruined, but you just don't know, and that's why we have to `free(self->data)` just before we `free(self)`—just because it's wrong to do that in the other order.

`pystr_dump`—in that we dump out the length, we dump out how much we've allocated so far, and what the data is in it so far. `pystr_len` returns an integer and it takes `self` as a parameter; the key to this is it returns `self->length`. You might ask why it is that we don't just let our calling code access `self->length`. This again is encapsulation: we don't want to reveal the fact that we're keeping track of length in this variable because we don't want the calling code to be messing with it. Remember that `length`, `data`, and `alloc` are kind of private. Instead of saying "just go look at `self->length`," no—I would like you to call my function and I will give you the thing you want. You just call the `len` function and pass in the instance, and that allows me to change the name of length, it allows me to interpret length differently, allows me to do all kinds of things. But at least the object writer is in control of the contract with the outside world. By hiding all the data and giving methods—we call these accessors—to access this data is a good idea.

`pystr_str`—if you think of Python, it's like you can say `str(anything)` and it converts it to a string. It just so happens that we're going to maintain `self->data` as a valid string. So when you say "take this string object and convert it to a string ready for printing," I'm just going to return the pointer to the string we've been maintaining all along internally.

We have some other methods that we've got to add: we've got to add an `append` to add a single character; you can see that it's got two parameters—it's got `self` and a single character `ch`. You got `append_s`, which is got two parameters: `self` the instance and a whole character string (which is a pointer to a character). Then we have `assign`, which is got two parameters: one is `self` and one is a pointer to a character string. I'm not going to give you these lines of code; I'm going to give you an assignment to write these lines of code. I'm going to show you how they're supposed to work but I'm not going to give you the code. I'm telling you that `pystr_append` is about 10 lines of code; `pystr_append_s` is just one line of code—it's a `for` loop; `pystr_assign` is about three lines of code. `pystr_append_s` calls `pystr_append`, and `pystr_assign` calls `pystr_append_s`, and so we do a lot of reuse here.

Let's take a look at how these are going to be used in our main program. We say `struct pystr *x = pystr_new();`—give me a new string object—and then we're going to append a single character 'H' to it, and then we're going to `append_s` a multi-character string, and we're going to `dump` it each time, and then we're going to overwrite our object with a completely new string. The key thing is you have got to build this—this is what you're going to build. I'm going to talk a little bit about how to do it.

Let's walk through what you might need to do in `pystr_append`. Recall that when we set this thing up, we created length, we allocated 10 characters, we allocated a 10-character array and had `data` point to that 10-character array, and we remembered that we had 10 characters allocated. The first thing that `append` does is it checks if the length is greater than what we've allocated—meaning that if we're going to put in character zero (like the letter 'H'), we can just append it and then update length. We still have 10 characters allocated and we've used one of them, and so we can just start appending into `data`. We have to put a zero after it so that the `data` is a valid string all the time. If you imagine that we create the new object, we have a new object that has a length of zero and it has a 10-character array, and we have a string and character in the first character—we're good. We have 10 allocated and we know we have 10 allocated. Then if we add an 'H' character, all we have to do is add 'H' into that array `data[0]` in that case, and then update length to be 1 and then say `data[1] = '\0'` so that we terminate it correctly. After that first line, the data is 'H'—it's a valid H string. We've appended a single character, we've updated the length, and then we have terminated the string. Then we go to the next line in C where we just in this case we're going to append the letter 'e', and we look at the length of it because it tells us where to put it: the length is 1, so we put it in `data[1]` and add `\0`, and then we check to make sure that we have space for it because we've got 10 but we've only used 2—we've really used 3 because 'h', 'e', end of character string—so we really use 3, but the length of the string is 3. As long as no one asks us to append more than 10 characters, `append` is a pretty simple operation: you just add to the character array that we've already got allocated.

But of course it gets interesting. You can append "hello world" and at that point we have 11 characters? Actually "hello world" is 11 characters plus the `\0`—so that would be 12. We have to extend. We have to call a function—we called `malloc` in the constructor, and now in `append` we're going to have to call `realloc` to say, "Ooh, I asked for 10 characters but now I want to extend that from 10 to 20 characters." `realloc` does that: `realloc` says, "Here's a pointer and it knows how many characters it is; please reallocate this pointer, take this date in this pointer, and give me make it 20 long instead of 10 long." It might have to copy it. Let's take a look at what `realloc` does so we can extend the size of a dynamically allocated area by calling `realloc` with the current pointer to the area and the new size.

In the constructor, you see that we `malloc` 10, and then we're in the `append` and we say, "If the length is greater than `self->alloc - 2`, we don't have space for two characters left, then we going to have to realloc." What we're going to do is we're going to change this from 10 to 20 characters. So we're going to take `self->alloc` which is 10 and add 10 to it; now `self->alloc` is 20, and then we're going to set `self->data` to `realloc(self->data, 20)`. This `realloc` takes a pointer and a new size and gives us back a new pointer. Now it actually may have to move it in memory, so you can't assume that `self->data` is the same before and after. But you can assume that if it had to move the data to find you a 20-character slot in its free space, that it will have copied all the first 10 characters, and then you'll get a new pointer. That's why you see `self->data` on both sides—both in the call to `realloc` and as the assignment statement.

We go back here and we can see that yeah, now we have 20 and it's got plenty of space for the "world" and the `\0`, so now we're going to show the code that's going to basically test our class. We're going to create a new, we're going to `dump` it, we're going to append a single character 'H', we're going to `dump` it, we're going to append a string. One way to make this simple is just have `append_s` call `append` repeatedly for nine characters because appending a nine-character string is the same as appending nine characters (not one character at a time nine times). Then `assign` assigning a completely new string means that you got to take length back and you got to set some things and you got to check the size and do a whole bunch of stuff. Then we're going to ask the `pystr_str` to give us back a printable string, and then we're going to ask the `pystr_len` to tell us how long this thing is. You get to write some code—not too much code, probably 15 lines of code—but it is code that you will need to think deeply about, and you're going to need to understand the structures, you're going to need to understand the pointers, etc., etc.

Up next, we are going to make a list class.

So the next class that we're going to build in C is an emulation of what you would do if you were building the Python list class in C. Let's just start by taking a look at sort of a Python and C version of this thing. In Python, we created a new list, then we append a whole string, then we print it, then we have another string, then we print it, we have another string, we print that, we ask how long is the list, we do an index which is a positional lookup saying "where is the string 'Brian'?" Then we say if 'Bob' is in the list, where's it? Or we say we can't find Bob, so we have to do an `if-else` and use `in` because otherwise we'd have to use a `try-catch` because if you do an index with a string that's not there in Python, it's going to blow up. We can either do an `if-else` or we can do a `try-catch`—it's sort of six and one half a dozen and the other.

In C, we're going to effectively call `pylist_new` to create a new list, we're going to call `pylist_append` and again remember all the time we're calling these things that are like methods, we're always putting the instance as the first parameter—in this case `lst` is the instance—so we're going to append "hello world", we're going to print it, we're going to append "catchphrase", we're going to print it, we're going to append "Brian", we're going to print it, then we're going to look at the list length of the list, then we're going to look up "Brian" and we're going to look up "Bob". In this case I made it so that the index just gives us back -1 to say "I didn't find Bob" so that I didn't have to `try-catch` because it's like a little more C-like. Then we do a `pylist_del` to clear up the memory.

We are about to switch from being the consumer of the list object to the builder of the list object, and our job as the builder of list object is to dynamically allocate all the data that we need to make this thing work. We don't get to see the details of that; all we know is there are these functions that we can call and this structure that we can use, and if we call the functions right, somebody else is going to deal with all of the dynamic memory that makes this work. You've done linked lists in previous assignments, so linked list should not be completely foreign to you, but now we're taking an object-oriented approach to implementing a linked list and hiding the implementation detail within the object—which is an important part of object-oriented programming.

Here's some basic stuff, and some of this should start looking pretty familiar. We got a `lnode` which is short for list node; we got a pointer to a character string, and then we have a pointer to the next one. We call that one `next` by convention—`next` is not a keyword; `next` is just a really common convention when we're making linked lists. That's just the node. So a linked list is a list of nodes, but then there's kind of the list itself, and that's what the `struct pylist` is. It's got a pointer to the head and a pointer to the tail and just a counter. If we create the new list—`pylist_new`—we are going to allocate the `pylist` object (which is a pointer: 8 bytes for head, 8 for tail, and 4 for count—should be 20 bytes) and then we're going to set the head to `NULL` and the tail to `NULL` to indicate that we have an empty list. We're just not creating a list with things in it; set the count to zero, and we're done. It's pretty straightforward. In some ways, this list is easier in some ways than the Python string was.

Now the destructor is a little trickier because we actually have to go through the list and we have to free up all of the text areas—not just the struct lnode, but we've also got the `char *text` that we've got to get rid of. What we'll see here is we're going to in the `pylist_del`, we're going to carefully start at the head and then loop through and remember that I `free(cur)` has got to be the last thing we do with `cur`. Once we say `free(cur)` for the Lnode, we're not supposed to touch `cur` ever again. You'll see I say `free(cur->text)`—that's the string that's pointed to in the current node—then I look up `next`—I'm looking up `next` before I call `free(cur)` because I'm not supposed to use `cur` afterwards. So I say `next = cur->next`—give me the next pointer before I wipe out `cur`; I wipe out `cur`; and then I say `cur = next` and so I just created that `next` variable inside that function just to kind of get past the `free(cur)` so I didn't have to say `cur = cur->next` after I called `free(cur)`. The loop goes through and it slowly but surely cleans up all of the Lnodes—there might be zero, there might be no head nodes and head will be `NULL` at that point and won't even run. But you got to free the text and you got to know where the next pointer is, then you free the current one, and then you advance to the next pointer and jump up to the `while` loop and do the rest, and then and only then afterwards do you free the `self` which is the actual `pylist` object. These structures tend to point to structures that tend to point to structures, and you got to when you're freeing them—you got to free them from the outside. Think of it as a tree: you got the leaves and the branches and then the trunk and then the roots—you got to free them from the leaves inwards. Just be real careful about that—that's part of the reason that I give you so much sample code where I do the `del` for you because I just don't want it to mess up.

If we take a look at the step of freeing the dynamic memory, you're going to see that if we have a head and we have a tail here, the first thing it's going to do is the Lnode that is the head, and then the first thing that's actually going to be freed is the text, and then it's going to free the Lnode, then it's going to advance to the next Lnode which has "is"—it's going to free the "is", then it's going to free the second Lnode, and then it's going to advance to the third Lnode and then it's going to free the "fun", and then it's going to free the last Lnode, and it'll notice that `next` is `NULL` and so we're done. There was a three-node list, and the last thing we do is we free the `pylist` itself. The order in which we free these things is really, really important, and you think of it as the leaves outwards—the "C", "is", "fun"—those are three strings that have been allocated; those have to be freed first before we free the Lnode that happens to point to them. Every little bit of order matters.

The one thing I want you to do in this one is I want you to make the list output instead of it being `dump`—you'll notice I called this one `print` not `dump`—and I want it to look exactly like Python's list output, which means it's got to open square brace, it's got the strings in single quotes, comma space in between them, etc. Don't try to use string concatenation to do this because you're in C, you're not in Python; you don't even know how long these strings are going to be. What you need to do is you need to cleverly write a loop that uses `printf`. Think of this as you can only use `printf`—don't use a string because you don't have strings—just use `printf` and remember that `printf` doesn't add a newline unless you actually put the newline in. It's pretty easy to do: `printf("[");` then `printf("'");` then `printf(the string);` then `printf("'");` then `printf(", ");` etc. It's about 10 lines of code, and enjoy yourself. I think you'll do a pretty good job of this, and you'll be impressed when you're all done, and then you think, "Oh, I'm walking down the path of Guido van Rossum because Guido van Rossum had to write exactly these lines of code." Now he actually was probably using a string class which I just told you not to use because he didn't want to call `printf` directly; he wanted to make it so you can convert to a string. But whatever—you're walking the path that Guido van Rossum walked while he was building the list object. That's what I want you to do.

Here's some more methods: some are easier, some are hard. `len` is really easy; `index` is not too bad—it's a `for` loop that you loop through, you look for a value, and then you're just return -1 if you don't find it; you just return the position. You got to kind of add—go 0, 1, 2, 3, 4, 5, 6, 7 and return the 7 if you find it. `append` is a bit tricky, but hey—that was Chapter 6; you should know how to do that. You've actually by this point in Chapter 6 you would have written one of these things, so go consult your own code at that point.

Here is the ultimate test case of our list class: you were just going to mimic that Python code. We're going to append a "hello world" string, append a "catchphrase" string, append a "Brian" string, print them all the time, we're going to print the length, and we're going to do an index lookup for "Brian" and "Bob", and then we're going to delete it. We always delete it because we're not in Python, so we're carefully deleting it. Other than the -1 for Bob being 404 in the Python (because that was kind of a joke), it is identical. We're really starting to build what looks like a Python list.

Up next—it's pretty much you guessed it—we did a string, we did a list—yep, it's a dictionary. We're going to actually build a dictionary in our next bit.

So now we're going to build a Python dictionary class, and here is the code that we would put in our dictionary. I kept the strings really short because of all the examples I want the examples to be pretty short and easy. What do we do? We create a dictionary, and we use the square bracket operator to create a key-value pair: the key 'Z' maps to "catchphrase". We print it out. The dictionary 'Z' maps to 'W'—which is replacing "catchphrase" with "W" because if you overwrite the same key, you have to replace the value. Then we're going to throw three more things: 'Y' maps to 'B', 'C' maps to capital 'C', and 'A' maps to 'D'—that's just so that it's not sorted too badly. Then I print it out and then I print the length of it. I do a `get` with a default value of 404, so sometimes I get the 'Z' I get the 'W', and for 'X' is not there so I get the 404 (again kind of an homage to the HTTP error code 404 Not Found). Then I use it to write a little `for` loop for key in dict, etc.—I can print the key-value pairs out. We'll do the same thing in C, and again this is almost a perfect transformation. Literally, we first create the dictionary with calling a `new`, then we `put` the word "catchphrase" in the 'Z' key, then we print it, then we `put` a 'W' in the 'Z' key (which should overwrite it), we print that, and then we set the 'Y' key to be 'B', the 'C' to be capital 'C', the 'A' to be capital 'D', and then we print that, and then we ask how long is it, and then we do a `get` to look up under the 'Z' key and the 'X' key—one of which is there, one of which is not there—and I get a `NULL` back in that situation. I guess I was a little C-like in my `get` code. And then I `dump` it out and I do a `struct dnode` loop: go from the head until it's `NULL` and I print out the key and the value from each of those dictionary nodes, and then I delete it at the end.

This is the code. Now again, notice we don't know much about looking things up; we don't know how the length is maintained; we don't know how the static and dynamic allocation is going to happen. We now have a contract with a bunch of library code that is going to implement this dictionary object for us and do all of the memory manipulation on our behalf.

Again, we start with the basic stuff. The big thing we're going to do is we're going to not just have a value—it looks a lot like a linked list—we're going to have a key-value pair. The `pydict` has a head and a tail and a count just like the `pylist`. If you look at the constructor, it's pretty much like the constructor for the list: we allocate the `pydict` structure and we set the head and tail to `NULL` to indicate empty, and we set the count to zero, and we're done. The same with the `del`: the `del` is very much like the linked list `del`—we have to because we've allocated the key—the key is also going to be a dynamically allocated pointer to a character array, so we got to `free(cur->key)` along with `cur->value`. But everything else is the same: we preload the `next` value, then we `free(cur)`, then we move to the `next` value, and then when it's all said and done we `free(self)` which is the `pydict` value.

When it's all said and done, we can call the `new` and then we can set a key like "catchphrase", and the key thing there is the key and value are both `malloc` bits of memory—just like you know before we had the text which was a `malloc` bit of memory and copied, and we had to free it—but now we just have two things, and so the key and the value are two things that are going to be `malloc` and then copied into the `malloc` area.

Some methods for you to build: `len` should be pretty easy. Similarly, we have a `print` that's going to be pretty, and I want you to match exactly the output of the Python. It turns out that we can make a method called `find` which returns a `dnode` rather than `get` returns a string, and `pydict_find` returns a `dnode`, and then we can use `find` both in `get` and in `put`. Now we use it pretty much in `get` to go find it and then return the value because we have the key—we look up `find` by key and then return the value. So that's pretty easy to do—the `get` once you have `find`. `find` is a `for` loop where you're going to go and you're going to find it, and if you find it you're going to send it back, and if you're not you're going to send a `NULL` back. Now you better check if it's `NULL`—including in the `get` you got to check if it's `NULL`. But then in the `put`, what you do is you look up the old one with `pydict_find`, and if you get one—if `old` is not equal to `NULL`—then you're updating the key, updating the value for the key. And if not, you're adding it. The thing about the `else` clause here is it looks a lot like a linked list because really if you look at this thing, it is a linked list—it's just there's two values in each one. We're not doing anything magical now. More advanced dictionary implementations might use hash maps or binary trees or other things like that that were in Chapter 6 that we didn't talk too much about, but for now we're just going to make our dictionary be a linked list, but instead of just a value it's a key and a value, so we can look it up by key. We're not doing too much tricky stuff to make our dictionary really by just adding a bit to a list.

Let's just take a look at how this is going to work in sort of the real world as it runs. Remember we have kind of the dictionary itself which is a head and a tail and a count, and then we have the dictionary nodes which is our key and value and the `next` one. Now the key and the value are not the actual strings; they're just pointers to strings, which means we're going to have to use `malloc` to when we get a key and we get a value, we're going to have to `malloc` and copy both of those things.

If we start and we see `pydict_new`, we're going to get a dictionary with head and tail that point to `NULL`. Then if we add "catchphrase", we allocate the key 'Z' and copy the key 'Z', and we allocate and copy the value and put those in key, and then `next` is `NULL`, and head and tail point to this thing. We've allocated three things: we've allocated a dnode and we've allocated two character arrays using `malloc`.

Then let's say we're going to run the next line of code which is setting the key 'Z' to 'W'. Now when you're in the `put` code, you go and you call `find` and you see that there is a thing—there is already a 'Z' in there. What you've got to do is you've got to replace "catchphrase"—you actually before you go and make a new value and copy 'W' into it, you want to free the old stuff, and so you tend to free the "catchphrase"—free the value that was in there before—and then you `malloc` and copy in for the new value. If you're done at the end of this, you will have "catchphrase" somewhere in magic free space—we don't know how C does magic free space, but it does do it. At the end of the second `put`, you still have one entry, but the value has been changed from pointing at "catchphrase" to pointing at 'W'.

Then we add 'Y' equals 'B'. Well, you do a `find` and there is no 'Y' key, so now it's more like a linked list: you create a new dnode and you append it to the end just like in a linked list, and then you save the key and point key at it, and then you save the value into new `malloc` space and then point value at that. Then we go to the next one where we point 'C'—we don't find 'C' in there, so we create a new dnode and then we do a `malloc` of the key and a `malloc` of the value and we point to those, and then copy the data into those two `malloc` areas, and then point key and value at those `malloc` areas. You can kind of see that this is really at this point, unless we find the key already in there, it's just linked list that happens to have two character arrays that are dynamically allocated and copied—one for key, one for value.

That was a bunch of object orientation; it was kind of a walk down the path that Guido van Rossum took probably in the first few weeks of him building the string class, list class, and dictionary class. Chances are good he built something very, very similar, and then he's like, "Okay, now I got to make this better." But if I was just writing this thing, he'd probably just type this out—it's kind of pretty for computer scientists who've been doing algorithms and data structures their whole lives: "Well, why don't I just make a class that does this? Now that I've got sort of an object-oriented universe, let me hide all of the dynamic memory." That's really what we're doing: we're hiding the dynamic memory and the implementation details and all the `for` loops and `while` loops—they're being hidden. They're important, and if you were to look at the source code to `str`, `list`, and `dict` in Python, you'd see they're allocating and reallocating; they're doing it a lot more clever than what we did. You don't want to call `realloc` too many times, but for now it works. We're doing small stuff. There is an infinite array of optimizations to make all of this way faster and more impressive, but that's really for another time.

We've kind of got the idea of the baby steps from a procedural language with pointers, structures, and dynamic memory allocation—how you would take the step using those underlying things in a procedural language to build basic objects and support those objects, perhaps as you're building a new language like Python.

Hello and welcome to our continuing series of lectures on improving our implementation of a Python object. What we've been doing is we have been building a series of approximate implementations of some of the things that we find in Python, like the Python dictionary. In the previous implementation, it was just a linked list with a key. We're going to eventually have to build all kinds of different implementations. Part of what we're doing is we're working toward abstraction, where we're separating what the object is that we're interacting with from how we build it underneath. We're going to do things like move our methods into the structure instead of just using prefix-style naming conventions, and just reduce the need to look inside the class or inside the structure that is holding our class for code that's in our calling code. We don't want to have to look at the class values inside the class. This is just continuing along understanding object-oriented principles. The three principles of object orientation are encapsulation, abstraction, inheritance, and polymorphism. For now, we're bundling more things together—that's encapsulation—and we're working on abstraction, and that is thinking about separately how we are going to use this object from how we're going to build the object. We're going to reveal less and less of our implementation details to the caller.

For a while we just said, "Well, we'll just take the class and add like an underscore and name it, etc., etc." It seems absolutely simple enough, and in some ways you see that C++ does exactly that when it's compiling C++ to C code. It seems like it's simple enough and it seems like you would keep it straight, but it turns out to be a bad idea in practice. Python strings—I can write Python code and not have to look up documentation—are real objects that follow the principle of encapsulation: everything that you touch is inside of the object like `upper`, `searching`, `find`. PHP strings are kind of more archaic in that PHP is more of a C-like way of thinking about things, and they're a type and then there's a bunch of libraries that know how to use this type. I'm going to show you some ickiness in PHP—but I do love PHP, so don't I'm not just criticizing PHP; PHP has a lot going for it. But in the language and the library, there are some annoyances.

Let's take a look at a little bit of Python and some equivalent PHP, and so you sort of see this notion that naming convention seems tempting but it's not necessarily a great idea. In Python, we say `x = "a string"`; we call `x.find()` and has the first parameter the thing we're looking for; and then we have `y = x.replace(old, new)`; and then we say how long this thing is—`len(x)`. Everything's very consistent. But if we look at PHP, it's almost identical except it's calling libraries. `$x` is a string with "old" in it, and then we're going to use `strpos`—that is the position in a string—and the first parameter is the what they call the haystack, and then the second parameter is the needle. But then we look at the replacement, which is equivalent of `x.replace` in Python, and it's not `strreplace`—it's `str_replace`. So do we use underscores or not use underscores? The thing that just drives me crazy is what is the—what would you expect the first, second, and third parameter of PHP `str_replace`? Well, if I was writing it, it would be the source string, the old search string, and the new thing to replace it with. But that's not what it is; `str_replace` says old string, new string, and then the string we're doing the searching in. You can go look this up—PHP talks about how there were generations of things like `strpos`, I think, is one of the earlier ones; `strlen` is basically—that's one of the newer ones, and so it's consistent with `strpos` but not consistent with `str_replace`. The naming conventions is just less than ideal, and you can just see from a programmer understanding is really simple that if we look at Python says `y = x.replace(old, new)`, I can remember that calling sequence, and I can never remember `str_replace` in PHP.

The thing we're going to do here is we're going to put the methods in the structure. We see some of our C code before and after. We create a `pydict`, and you'll notice that just like what PHP did, I called those `pydict_put`, `pydict_len`, `pydict_get`—I was consistent because I always used underscores, and `pydict` is the name of the structure—`pydict_del`—and I was pretty consistent with that. But now what we're going to do in the name of encapsulation is we are going to take all those methods, make them be part of the structure; we're going to find that they're just pointers to the methods, but we are going to have global methods—we're just not going to access them through their global names.

So we're going to create a new `pydict` saying `pydict_new`, but then we're going to call to put something in: we're going to call `dict->put`, and remember we have to make this first parameter like the `self` parameter in C—that's just always going to be that first parameter because we're sort of doing it Python style. You kind of know that 'Z' is the key and "catchphrase" is the value, and so that's the calling sequence. That `dict` comma is just because we're not an object-oriented language, and so we put `self` in there again—homage back to exactly the way that Python did it and why they did it the way they did it, because they were creating an object-oriented framework on top of a non-object-oriented environment just like we are. Then you look at `dict->len(dict)`, and of course putting `dict` in is the first parameter—it's redundant but necessary—and we can do a `dict->get` and we in effect other than the first parameter which is `dict`, we are putting the key in and away it goes. Then we could call the `del` method. Now you'll notice that every single method that is associated with a `pydict` is in the `pydict` structure.

Let's talk about how we're going to do that and why. This all kind of falls under "leaky abstractions"—meaning that when we're in the main calling code and we sneak in and peek at the data attributes inside the class, we call this "leaking." Later we'll talk about iterators and why iterators seem inconvenient and clunky, but their whole job really is to hide implementation details to make a cleaner abstraction. When the calling code depends on the internal implementation names and such, that is what it is to be leaky. We need to define a contract between the class and its calling code from above that we won't change, and we're going to call this contract an interface—another kind of word for that is abstraction.

If we look at all the code in our earlier implementation, the whole thing is leaky, especially if you look at that `for` loop where it says:

```c
for (struct dnode *c = dict->head; c != NULL; c = c->next)
    printf("%s %s", c->key, c->value);
```

That should trigger a little like "Don't look inside these things." Later we'll talk about iterators and how far we go and what we're actually looking at. This code that we're looking at right here, I think it's pretty, but it kind of violates the abstraction boundary because we're looking too deeply into the fact that this is even a linked list—we don't know there's a linked list; it may not be a linked list, it may be some other kind of a structure, it may be a tree or whatever. We will later get to the point where we will make these things different implementations, not just a linked list. This is this idea that you should be like, "Oh no, there's this little wall but now I'm looking inside." When you're looking inside, that's when you're kind of violating the abstraction boundary—or we call it a leaky abstraction.

What this leads to is the notion of not all object attributes are the same. When we're going to build an object, we are going to decide what parts of these things are the contract and what parts are "leave us alone; we're going to hide this stuff." The concepts in object-oriented programming are that things that the calling code is allowed to see—whether they be data or methods—are called `public`. Things that are like reserved for class use only are `private`. When we start talking about inheritance (which we won't talk about too much), there's this middle class called `protected`, and that is stuff that classes and derived classes can look at, but not the calling code. `protected` is sort of more like `private` from the point of view of the calling code.

If you look at the abstraction boundary that we have here, we see that the place where the abstraction boundary is sort of failing is that `head` and `tail`—we want to make an abstraction boundary and say that the motion of head and the tail, that's going to be all ours and that's going to be all inside, and that's inside the abstraction boundary and you're not supposed to mess with it.

If we look at how we do this in Java, there is a keyword called `private`. In Java, we're making a `Point` class and we're making two double values that we're saying `x` and `y` are `private`—which means you can't access it outside of this class. The constructor is `public` and the `dump` is `public`. You see that the `private` means that you can't access `x` and `y` outside of the class, but you can access `dump` and the constructor.

In C++, you see a `private` and a `public`, and so `private` says this `double x, y` are things that can only be used inside the class, and `public` is the constructor can be used outside the class and the `dump` can be used outside the class. This is just syntax that they put in.

Interestingly, access control in Python is a little sort of wonkier because Python doesn't really put things like `public` and `private`. What Python is doing—you've seen these across all the Python you've done where you see these double underscores ("dunders" as it were)—like the constructor `__init__`: you're not supposed to call `__init__`; that's just when you create an object that's what happens. `__init__` is an internal method—it's a private method. `__x` and `__y` are totally valid variable names except we're marking to the outside world, "Hey, you're not supposed to access these." And then `def dump`—the fact that we didn't put double underscore in front of it means that it's `public`. Double underscore is the signal inside of Python to do access control.

We look at some of the stuff that C++ really does—this was borrowed in many ways from how C++ does things internally.

Up next, we're going to talk about this map and the abstraction and the kinds of things that we do under the covers of the implementation details of the abstraction.

So now we're going to dive into the notion of abstractions. We're going to take an interface and kind of compare it across a number of different languages. We're going to call this abstraction a "map." A map is a common term that we use kind of abstractly to describe key-value collections. Each different language tends to have a different name for that: C++ they actually call it a `map`; Python calls it a `dictionary`; Java also calls it a `Map` but with an uppercase; PHP we call them arrays; and in JavaScript they're actually objects. We're going to look at the iterator pattern as an abstraction for looping across multiple implementations.

Let's take a look at some sample Python code that's playing with a dictionary class. We create a dictionary at the very beginning, then we fill it up with some key-value pairs. You'll notice that `d['z'] = 8` and `d['z'] = 1`—that's got to be a replacement, so there's no 8 in there after that second replacement. We then print it, then we do a `get` of 'Z' to see if it's there, and then we do a `get` of 'X' and it's not there, so we see `x = 42` when it executes. Then we say, "Give me an iterator of the items in this dictionary." What that basically is going to do is the iterator itself is not a list. In earlier versions like Python 2, when you ask for the items, you tended to get a fully filled-out list, but that's a waste of memory. The iterator is simply a data structure that is keeping track of where in the list we are, and then we call it `next` over and over to advance through the iterator, so we don't have to make a complete copy of all the data—we just have a little pointer that advances through. `items` is a relatively small data structure—it doesn't include all the data in the dictionary; it just is itself a pointer to something, it's all internal. Remember abstraction is like, "I can give you the next thing"—internally there's pointers and all kinds of crazy things inside these iterators which we shall soon see.

If you print out `items`, you will see that it's like a `dict_itemiterator` for dictionaries; that's what that class `dict_itemiterator` is telling us. But then we can call the `next` function which is built into Python and say, "Hey iterator, do your job and hand me back the next thing," or if we've reached the end of the dictionary, `False`. These are ordered dictionaries, of course, but we get back the entry or we get back `False`. We say `while entry:` then we print the entry, and then we say, "Hey, give me the next one," and then loop up to the top, and when it becomes `False` we're all done. Because this is an ordered dictionary, you see Z1, X9, B3, A4, and then it finishes. We don't know about `next->next`; we don't even know in this case—we're just getting a tuple back, so we do know that.

If we take a look at the same kind of concept in PHP, we make an array and we fill it up: `$a['z'] = 8`, `$a['z'] = 1`—that's an overwrite—and then we put three more things in, and we can print them out and we see that it's kind of an ordered dictionary as it were: X, Z, Y, B, A. Then we do a `get` and we're using the null coalesce operator which is the double question mark, so we say `$a['z'] ?? 42`—that's kind of like a `get` but that's a PHP 7 and later. We look up 'X' and we don't get it, so we see `x = 42`. Then we run through an iterator, and again there's structures inside of arrays, but we know nothing about how PHP implemented the arrays; we just know that if we say `foreach ($a as $key => $value)`, we can print out `$key` and `$value`. This is a very abstract way of saying "I want to go through all of them; I want the keys and values; give those back to me, but I don't care how you do it—whether you make extra copies of the data, etc." So that's another iterator pattern.

In C++, the data structure we created is a `map`, and if you read this you'll see that it talks about how the implementations work, etc. The C++ equivalent of a dictionary is in effect a `map`. This is some C++ code. The first thing we see is we're going to create a `map` and in this `<string, int>` syntax you're seeing that the `map` is mapping a string to an integer, so the key in this case is a string and the value is an integer. The previous two languages didn't care so much about types, and so that's why they didn't have that—but now we're in C++ which cares greatly about types, and so now we say `mp["z"] = 8`, then `mp["z"] = 1` which again is a replace operator, then 'Y', 'B', and 'A' are set to 2, 3, and 4 respectively. We do like a `get` operation, and this one is a little funky—see why they didn't give us a `get` operation, I do not know. But what this is using is a ternary operator and saying `mp.count("z")`—how many 'Z' keys are inside this thing? If it's greater than zero, we print out `mp["z"]`; if it's not greater than zero or zero, then we print out 42, which functions like a Python `get` on a dictionary. This syntax is funky—you can go like Google it; there's just no—it's like there's two ways you can do it and neither of them makes me particularly happy because I think that for a map-like object, a `get` with a default is pretty valuable. The notion of running through and counting means you found it or didn't find it, and if you found it why don't you give it back to me? But they just don't have a `get`.

Now we see an iteration: it says `for (auto cur = mp.begin(); cur != mp.end(); ++cur)`. `auto` is a type but it's an automatic type, and it knows that this `mp` is a `map<string, int>` and so it creates this `cur` pointer which is a pointer to not exactly a `map<string, int>`—it's a map entry, but we don't have to care about that. There's actually a type—the variable `cur` has a type; whatever `mp.begin()` is going to give us back as a type, and it knows that based on `map<string, int>` and it makes `cur` the right type. This is like "whatever type you want," but it is not "any type"—it's a very precise type, and that's a hallmark of C++—all the types are very, very precise. It's a `for` loop: you see the three semicolons—the initialization clause `auto cur = mp.begin()` says, "Hey, we've got our iterator; get me started—`begin` go to the beginning of it and give me the first one, and as long as `cur` is not equal to `mp.end()`" (the `end` there are no more—that's kind of like their `NULL`), and then `++cur` so we're incrementing `cur`. There's a key and a value, and they don't call them key and value—they call them `first` and `second`. That's the thing coming back from `mp.begin()`: it has an attribute `first` and attribute `second`. We call `cur->first.c_str()` to convert that to a C string so I can use `printf` so I don't have to use `cout`—just because I don't know why I didn't want to see `cout` in this one. You see an abstraction where the `first` and the `second` are known, but because this is a key and a value that's not such a big deal.

That's doing the same thing in C++.

In Java, they have an interface—you see the word `interface` here—an interface that named `Map<K, V>`. Just like in C++, this is saying a map is a key and a value, but what we're putting in here is the type of the key and the type of the value. We're going to make a map that has a string key and an integer value. You might say, "Why didn't I do string string?" and that's because it makes it just easier when I'm writing so much C code; it also will be fun when we actually count things. `Map` is the class, `String, Integer`—that's kind of polymorphism where it can be a map that maps strings to integers or integers to strings or strings to strings or who knows what to who knows what else, meaning this map is exceedingly flexible and it doesn't care what kind of type it's using as long as the type meets some basic criteria.

Here's a bit of Java code that does the same thing that we've been doing. We see that we're going to make this variable `map` (lowercase) is of type `Map<String, Integer>` and we're going to create a new `TreeMap<String, Integer>`—the `new` creates a new object. The difference between a `Map` and a `TreeMap` is a `Map` is an interface and a `TreeMap` is an implementation. The `TreeMap` says, "We're going to build this key-value store, but we're going to store our data in a tree," and that says to a computer scientist that it's going to have a certain performance and memory footprint. Trees are a great way to store key-value data, but they take a little bit more memory than a linked list, as we will later see. You might use `HashMap` instead of `TreeMap`; a `HashMap` is a simpler map implementation but doesn't keep things in order, so you can choose. The map doesn't change, but you can say "I'd like this to be a `TreeMap` or a `HashMap`"—they're both key-value stores—one is an ordered key-value store and a `HashMap` is an unordered key-value store, and they both have different performance behaviors and internal implementation details, but it doesn't matter because they're both maps and this code that we write—we could literally change `TreeMap` to `HashMap` and the code would work exactly the same, but the order of the key-value pairs might be a little bit different.

Now you'll notice that when we're putting stuff in, we call a method: `map.put("z", 8)`. Everything we've seen so far says like `map["z"] = 8`. Java chose not to do what's called operator overloading, and so it really does everything in a method. The kind of things that you think are going to be done with an assignment statement or some other syntax tend to be done with methods and parameters. `map` is the object instance that's being worked on, and `"z", 8`—that's basically saying `map["z"] = 8`, and we'll do an `out` of `Z1` which is going to overwrite. You'll see I'm doing the same thing in each one of these things, and then put in Y/B and A with 2, 3, and 4 respectively. I can print it out, and if you look at the printout it looks a lot like what it looks like in Python. There's this thing called `getOrDefault`: `map.getOrDefault("z", 42)`—if the key 'Z' is in there, give it to the value or just give me 42 as a default. In the first case 'Z' is there, and the second case 'X' is not there, so you see `x = 42`. That's not a bad name for it; it's a little more verbose than `get`, but pretty much the same as what we do in Python.

Then we have an iterator, and now you see in this `for` loop you see kind of the notion of the fact that the iteration variable has a type—we don't have this `auto`; later versions of Java may have an `auto`, but now I'm explicitly showing you it's not a `Map<String, Integer>`; it's a `Map.Entry`, which is an entry inside of a map—it's an abstract interface to the entry inside of a map. Each entry has got to match the String/Integer that's in the map, and so there's a `Map<String, Integer>` which is the whole map, and then there's a `Map.Entry<String, Integer>` which is one of the entries. This map entry is also kind of an iterator—we're going to iterate and move forward. It's not just the key and the value; it's really the key and the value and the position, but we don't see the position. All we know is we keep using this `for` syntax which is kind of like a `for-in` in Python, and we call `map.entrySet()`—"I want a set of all the entries"—and that `map.entrySet` does not construct a giant in-memory list and then go through it; that actually creates a single map entry with the key and the value of the first one, and then you hit it again and it gives you the second one, you hit it again it gives the third one, and pretty soon it gives you `NULL` which means that the loop is going to stop. The entry itself does have a key and a value. Now key and value are known in the `Map.Entry` interface, so you say `entry.getKey()` and `entry.getValue()`. They're using methods to give us back the key and the value versus in the previous things you saw attributes being used in the iterators. That's because Java is obsessed with preferring to use accessor methods like getters and setters versus just grabbing attributes. The key thing is they can add just a little bit of business logic if they want, rather than having to do something and then have the key and the value already completely computed sitting in an attribute for you to use. `entry.getKey()` sometimes it just grabs something that's already got computed, or it might actually go do something or do some work. By putting these things in what Java calls getters and setters—in this case we're not seeing a setter so much—making it so that instead of it being `entry.key`, it's `entry.getKey()`. That's a very Java way of thinking about this.

We started by talking about a simple Python dictionary where we fill it up, we use `get`, then we create an iterator and then we abstractly loop through that iterator. That's what we wanted to accomplish in this section—just to see how that is done in a wide range of different languages, because the map abstraction is like this thing that we use as software developers, and then it's a kind of a sealed thing, and underneath it all the magic happens.

I want to talk about the C++ programming language for just a bit because C++ plays a really, really important role in the development of object-oriented programming. C of course came out like '72 through '78, and then C++ came out in 1980, and then both C++ and C co-evolved through the early 1980s, and then you see things like C# and Java and Python and PHP all informed heavily by C++. If we look at how object-oriented was happening kind of before C++, it was kind of like C++ wasn't really appreciated by the typical mainstream procedural programmer of the day, and so things like ALGOL and Simula—it was kind of like there were tribes that liked procedural and tribes that liked object-oriented. But then C++ came along and sort of pretty much unified it, which meant that you probably learned Python as your first programming language and you were using object-oriented programming from the time that you started. C++ is what sort of unified that, and it was C++ as the number one procedural programming language and then C++ as the number one object-oriented programming language that kind of brought order to the notion of procedural/object-oriented hybrid, etc. Everything that kind of came after 1980 was really strongly influenced and informed by C and C++.

Let's take a look at how this sort of changed over time by looking at some syntactical influence. C++—which was the earliest—which is a preprocessor plus a compiler (it turned into a compiler on its own eventually)—has this concept of a `map` that has a separately selectable type of the key, type of the value, and it uses the square brackets: `map["z"] = 8`. That is in effect a `put`—that's like an insert into the map or update of the key—and it's a pretty succinct syntax. Python came up with a way—Python really didn't want to make a more complex syntax than C++, so Python worked on its language to make it so that you could just say `d = dict()` and it was a typeless language, and so we don't care the fact that it's going to be strings mapping to integers because you can map lots of things to lots of things in Python. But it did follow the `d["z"] = 8`, and again you use this from the beginning when you first started programming in Python and you thought that was just natural. But what's really going on is more like what Java did in 1995: we're not going to use the square bracket to do `put` stuff into a map; we're going to be more pure here and we're going to create methods. If you look under the covers in Python, you see that that is really a method that does that insert of the key 'Z' and the value 8. But if you look at Java, it says `Map<String, Integer> map = new TreeMap<>();`—so we again have this notion of a generic class—capital `Map`, `Map<String, Integer> map` which is our object variable, equals `new TreeMap<String, Integer>` (which of course is choosing the underlying implementation), and then they have the syntax of a setter style: `map.put("z", 8)`—giving the key and the value as two different parameters. There's choices that each of these languages are making, and I'll try to highlight them as we go through it.

I want to talk a little bit about how C++ and its object approach and design made it so that a class like the `map` works almost the same as like a sort of a low-level class like a `float` or an `int`, and it has access in particular to kind of the special characters or operators like square brackets or plus or minus. How that happens is you can create a specially named method inside of a C++ class that the compiler will consult and call when it encounters certain language syntax. As it's parsing the language syntax like square brackets, it's like, "Oh, I've got some code to do some work here." This concept is called operator overloading—the behavior of the operator is controlled by the writer of the class. You are writing a class.

In this bit of code here, I've created for no particular reason a class that I call `TENINT`—ten integers in a row—and I have an array of 10 integer values, but that's `private`, so that's something that the outer class can't talk to. You can't say `ten.values`—like in the main, `ten.values`—no, you're not allowed to touch that because it's `private`. But what I do is I create a `public` method which is the square brackets operator method—the method to be called when the compiler encounters square brackets on my class name, my object name, followed by square brackets. The first thing we see is the return type of this operator `[]` operator code is an integer reference—an integer that can either be read or written, which means it can be on the left or right-hand side of an assignment statement. The parameter that it's being given is an integer index, which is the thing inside of the square brackets. Now it is a reference because of the Ampersand, but it is a constant reference—`const int &`—meaning we are not allowed to change it inside of this function. `const` means we're leaving it alone, which means we're not allowed to say `index = 42` inside the operator the square bracket operator method. What we're returning is that private variable `values[index]`, but we're returning a reference to it, so wherever it appears in the original C++ code in the main, what happens is that reference can be like I said on the left or right side of an assignment statement.

Let's take a look at how this works in the main code. I am going to create a variable called `ten` of type `TENINT`, and then I say `ten[1] = 40`—which means I'm storing 40 in position 1. But when it sees that `ten[1]`, it says, "Oh, this little class has an `operator[]`, so I better call that little method, pass the 1 in." Then that returns a reference to `values[1]`, and into that reference the 40 is assigned. Python doesn't have "return a reference" and it doesn't have "call by reference." C kind of does, but they're pointers, and references are different—references you'll notice there's no special syntax to dereference a reference, whereas when you get a pointer you got to have special syntax to dereference a pointer. This notion of call by reference and return by reference is impressive in C++ and allows it to do a lot of things, and allows us to have this seemingly native line of code `ten[1] = 40` which is really just a bunch of method calls—amazing.

Then we immediately say `printf("ten[1] contains %d\n", ten[1]);` and again when this is kind of a right-hand side of an assignment statement, it's looking it up; it calls the method—the `operator[]` method—passes 1 into it, and then we return `values[1]`, and that's what gets printed out. Then we say `ten[5] = ten[1] + 2;` and now we see `ten[1]` on the right-hand side of an assignment statement which calls that same code in the `operator[]` method within the class, passes in the 1, returning the reference to `values[1]`, but then that reference is just 40, and then we add 2 to it, and then we assign it into `ten[5]` which is again calling the `operator[]` method to get a reference to `values[5]` and that assignment happens. All I really did was kind of faked it, but I used it to show you this lovely ability to do operator overloading.

When I first found my way into Java, my greatest disappointment was—because I taught a C++ class and then I learned Java—I wasn't a whiz at C++ but I really thought it was pretty elegant. For me, my brain was—I didn't learn Python first; I learned C++ first—and I'm like, "Hey, that's what object orientation ought to be." Then I'm like going on Java—Java didn't do that. Java basically does not want—and did not want as a choice—to take values by reference in method calls, and even more, it did not want to return references in the return values of method calls. Those two things—the Ampersand in the return type and the Ampersand in the call parameter—those are essential for C++ to accomplish this. Java did not want to return references in particular because it has to do with garbage collection and variables going out of scope, etc., and if you return a reference you don't know when it's out of scope. These are powerful, complex, and potentially quite dangerous things, but the C++ design was: "Hey, you are a samurai warrior and you are going to use these very wisely, and we don't want to take power away from you; we want to give you all the power that you might want and just trust that you're not going to make mistakes." The choices that Java makes and Python makes are like, "No, no, no, we don't want you to make mistakes, so we're not even going to give you this kind of thing." There are other ways to do everything—tuple returns in C# is a good example of an homage to this notion of returning things is not always just a single thing. C++ is kind of unique.

Now again, Python emulated the C++ syntax that was quite beautiful—that was a result of C++'s support for operator overloading. Python saw the beautiful syntax that C++ would give you when you did the right things—the compiler would give you this beautiful syntax and still call your methods inside the object—but they didn't want to do the call by reference and return by reference that C++ did, and so what they did is they did basically a syntax transformation. Python is in this sense very Java-like in that everything has to happen through methods, but then there's these hidden methods.

Let's take a look at the code. I'll create a dictionary named `x`, and then we say `x[1] = 40`—and again we know what this means: that means somewhere under the key 1 there's 40. Now I can print this out by saying `x.__getitem__(1)`. That's taking the index inside of the square brackets and passing it to a predefined Python-understood `__getitem__`. The square brackets turn into `__getitem__`; `x` is the object and the parameter is the syntax. If we think about it on the right-hand side of an assignment statement where we're just reading it, it's just doing a `get`—it's kind of doing a getter-like thing: give me item 1, and out comes the 40. That's how the print of `x[1]` is a 40. That's really what happens under the covers: there is a class which has `__getitem__` defined in it as a method, and that's how it loads `x[1]`.

If we go down another line and we say `x[5] = x[1] + 2`, seems simple enough, and literally for years Python software developers don't even need to know that this is miraculously and beautifully complex. But what this translates into at runtime by compiler syntax transformation is the `x[1]` on the right-hand side turns into `x.__getitem__(1)` which pulls up the 40, and then plus 2 gets added to it, but then that expression is passed into `x.__setitem__` in position 5. The left-hand side of the assignment statement is the `x[5] =` part, and that's calling `__setitem__`. If it's doing a square bracket lookup on the right-hand side, it's calling `__getitem__`; if it's doing a square bracket on the left-hand side of an assignment statement, it's doing a `__setitem__`. This means that there was no need to return references, no need to process references—none of the hoops that C++ went through. You see that Python did not choose to implement the way C++ did, but they supported the very elegant syntax.

Java in 1995 takes it one step further in that they're not even going to give you that cool syntax; they're like, "No, we're going to say just do `map.put` and `map.get` and call it good." If you know that `map` is an object and you need to do a `get` and a `put`, do the `get` and the `put`; we're not going to do this little syntax transformation that makes it pretty, and we're also not going to give you operator overloading because again operator overloading requires references because it allows the class to return a thing that can be used on either the left or right-hand side. Java did that because they did not want to make their memory management more complex. It's hard to argue, but what this kind of shows you is the amazing interplay between these languages.

Bjarne Stroustrup went to school in Denmark and started working on C++ in Denmark but then was hired to go to Bell Labs in New Jersey, where he met and worked for a number of years with Bjarne Stroustrup and Dennis Ritchie and all the folks at Bell Labs that gave us Unix and C over the decades. C++ kind of came to the world from Bell Labs from Murray Hill. Guido van Rossum, who was in the Netherlands at the time, really was just looking at all this stuff and using all this stuff and an expert in C and C++. Back in those days, we tended to look a lot like the code that C++ generated, and Guido's like, "I'm just going to borrow these are really good patterns." That's how we see so much influence of not just the syntax but the actual runtime conventions. If you look at some of the generated C++ code, the concept of `private` is often done with underscores—they use underscores a lot. Python's like, "Yeah, I'll just borrow that; I'll just use double underscore as my signal of `private`," and away you go.

To show the influence that C++ and C had over Python, both in the syntax and in the runtime, we can take a quick look at some internal details of how Python works. Python turns out to have almost identically implemented operator overloading as C++, but we don't see it—it's all internal; you have to kind of look. On the left-hand side, that's the code that I just got done going through—that's the C++ code that has the `private values` and then the `public operator[]` overload. If we look on the right-hand side, we see a class `TENINT`, and I'm creating a `__values` which is `values` `private` as a dictionary, and then I'm going to define the `__setitem__`—this is like a private method called `__setitem__`—and then a private method called `__getitem__`. Python basically has the left-side and right-side assignment of bracket lookup operators different: `__setitem__` is the left-hand side and `__getitem__` is the right-hand side. You'll see that in the `__setitem__` I'm just taking `self.__values[index] = value`, and in the getter I'm returning `self.__values[index]`. That's the right-hand side.

If we look at the code, I see let's make a `TENINT` on the variable `ten`: `ten[1] = 40`. Python transforms that `ten[1]` syntax into a `__setitem__` of `ten`, the number 1, comma 40, and then call `__setitem__`. You can see of course it worked right—the three values are `self`, `index`, and `value`. `self` is `ten` which is the object instance; the `index` is the thing inside the square brackets; and the `value` is the result of the expression on the right-hand side—it's not just 40, but it's the expression on the right-hand side. That goes in. We see the print `ten[1]`; that is a right-hand side reference to `ten[1]`, so that's going to call `__getitem__`: `self` is `ten` and `index` is the 1, and we're going to just return it, and that's going to print out a nice little happy little integer which is exactly the variable 40. It says `ten[1] contains 40`. At this point it should be obvious what's going on when I say `ten[5] = ten[1] + 2`. The `ten[1]` on the right-hand side turns into a `__getitem__` that gives us back the 40 value; then the 40 and the 2 are added together to finish the right-hand side of the expression; then we're going to assign that into `ten[5]`, which then turns into a `__setitem__` of `ten`, 5, 42, and then that stores 42 in position 5 in our private variable `__values`; and then I print it out which is the left-hand side lookup of `ten[5]` which calls `__getitem__` again with `self` is `ten` and `index` is 5, and so we get the 42. You see how they're so similar inside. Again, if you look at generated C++ code from early C++ compilers, you'll see these double underscores used in various places, which means that Python in its internal implementation used the same patterns as C++ did in its internal implementation. Python chose not to do call by reference and return by reference; Java chose not to do call by reference and return by reference, and Java chose not to do the fancy syntax transformation. But who knows, maybe one of these days Java could do that syntax transformation and be like, "Whoa, Java has everything." Python has shown the way about how you do this without doing call by reference. Again, that Ampersand operator and Ampersand index on the left-hand side—that's the scary part where language designers are like, "I'm not sure I want to go do that," because C++ is not a garbage-collected language, but Python and Java are garbage-collected languages, and that's not the only reason that Python and Java didn't want to do call by reference, but it is one of the reasons that it just simplifies to know that when a function is done, it's done—there's not sneaky little pointers inside that function that need to stay alive, so it allows you to throw stuff away when functions are finished.

Enough of that. Again, I'm just trying to show you in the simplest possible examples the kinds of design decisions that all these language and library designers were doing as they built the languages that we know, love, and use today.

So it's time to stop deep-diving into object-oriented theory and get to writing some code. We're going to start with something simple: going to do encapsulation. The second thing we're going to do is iteration, but for now we're just going to do encapsulation. Really, most of this code you've already done; we're just kind of refactoring it and moving things around and taking these functions that we named by convention and we allowed the calling code to use, and moving them into the class using some pointers. A real accomplishment here is the `map->put`, `map->get`, and `map->del`—these things are now named and accessed in such a way that they are attributes; the functions we're calling are attributes in the class itself. Other than that, it's not that different. The other thing we're going to do is be a little more explicit about what things in these classes are `public` and what things in this class that we're building are `private`.

We'll start with the map entry. This is the structure that makes up the nodes of the linked lists: the key is a character string, and the actual value is an integer—we're just going to make it simple. We got to dynamically allocate the key like we've been doing, and then we have a `prev` and a `next`. The key—there is the `prev` and the `next` are double underscore, so that means they're `private`; but we are going to decide that `key` and `value` are `public`, and we just indicate that much like Python would do by not putting double underscores in front of it and remembering in our mind that they're allowed to be used in calling code.

The map structure—most of it looks pretty simple: we have a head, we have a tail, and we have a count—you've been maintaining those for some time now; those are `private` attributes, so we've renamed them in such a way that they have double underscores in front of them. Then we have a series of `public` methods. We have five of them. The key thing is these are pointers to functions, and that's what `void (*put)`—that means that there is a variable in the structure named `put` and it is a function pointer that will return a `void`; it's a pointer to a function that returns a `void`. Not only are we defining the attributes that we're going to use to access the function, we're also defining the calling sequence: it returns a `void` and it takes three parameters: a `struct map *` pointer itself, `char *key`, and `int value`. When it's all said and done, this is not putting the code in here as it might say in JavaScript for example; what it is is a single 64-bit number which is a pointer to the beginning of a function. The method signature has to match, so we're defining the method signature, but in terms of allocating we're really allocating one pointer for `put`, one pointer for `get`, one pointer for `size`, one pointer for `dump`, and one pointer for `del`. Again, you know, you look at `get`—`get` takes as its first parameter a pointer to the map (which is `self`), a key that we're going to use to do the lookup, and then a default value to return, and then `get` returns an `int`. That's pretty straightforward. It took me a little while to get the pattern right about because the parentheses here are really, really important because we're both defining the attribute name and the rules of its use and the method signature of the function that we're eventually going to point to. But that's pretty much it.

The constructor is pretty straightforward—it's not that different than the constructor that you did. We got to build these functions: `__map_put`, `__map_get`, `map_size`—they're outside of this; they're above us in the source code somewhere—and we're just saying `p->put`, which is an attribute—`put` public attribute—`put` is equal to `&` the address of the `__map_put` function. Super simple: Ampersand is address of address of that function; `get` is address of that function; `size` is address of that function; `dump` is address of the function; and we're done.

This is showing you that the `head` is a 64-bit pointer, `tail` is a 64-bit pointer, `count` is probably a 64-bit integer or a 32-bit integer; `put`, `get`, `size`, `dump`, and `del` are all 64-bit. The size of the map itself—the map structure—is about 10 words or less, and that again has to do with efficiency.

You probably have most of the code you need for `map_put`, `map_get`, `map_size`, `map_dump`, and `map_del`. `map_dump` is pretty simple: `self` is the pointer to the map, so it has a head and a next, and we're going to just go through it until `cur` is equal to `NULL`. We got a map entry which is the type—now we don't double underscore the `cur` because that's really just an automatic variable inside this function that has nothing to do with the outside world. You'll notice that we're just accessing `__head`, we're accessing `__next` because we're in the class, and so those are `private` but they're totally legit to access them when we're building a dump tool inside the class. `private` things are accessed in the methods in the class—that's normal. We don't have to hide those.

I'll tell you when I'm building something like this, the first thing I want to get to work is some kind of a dumper because how am I going to debug? I mean when I write this code before I hand parts of it over to you, I have like `map_dump`, `map_dump`, `map_dump`—every line I put a `map_dump`, and eventually when stuff starts working I start taking the map dumps out. Debug, debug, debug, debug always. That's why I'm just like—I couldn't write this code if I didn't have a `map_dump`, and so I'm going to make you guys do it as well.

The destructor—like most destructors—the key thing is to draw the picture and figure out what parts were dynamically allocated and then call `free` or which parts came from `malloc` and then make sure you free them. We're going to loop through and again we're in the class so we're happily using double underscore attributes; we're going to loop through, and the order is always important but by now it should make sense: we're going to free the `key` because remember that's a string pointer that we `malloc`ed. We do not need to free the `value`; that's actually just part of the map entry struct, and when we're going to get rid of that in a second, we're going to advance to the `next` one first and then we're going to free the current map entry, and then we'll say `current = next` and we're going to loop up. Eventually we're just going to go through the linked list and free the key and then free the entry itself, and we've given back all of our data, and then we're all done with that—we actually free the 10 words or so that is the map structure. This should start to look familiar to you.

`get` is pretty simple as long as you have some code that like `map_find`—`map_find` is going to do all the hard work. `map_find` can look at `__head` and `__next` and look at all that—write some `for` loops, should be not too hard. `__map_find` is `private` but we're in the class, so just have fun talking to the `private` stuff.

`map_put` is something you're going to have to write, but if you think about it—if you get `map_find` and it returns you that—and you've done this before, you've used a `find`-like method to find the thing in the linked list and you update it if you found it—it's really simple: you just change the value and return. If not, you add it to the end of the list: you construct a new map entry and you add it to the end of the list. I hope by now you can knock these things out.

That's basically it. I mean, if you really think about it, this was a very simple section where all we're doing is changing from globally named functions, we're enforcing the rules of `private` (double underscore), and then we're taking those pointers—we've declared pointers to functions in our map—and then our constructor sets them up, and the rest is really just refactoring code that you pretty much already have.

So now we come to the last section of this module, and that is iterators. It's all been building up to iterators. This is a situation where you might say, "Wow, I don't like iterators. Iterators seem like a more complex way to write loops than just looking at head and next and sneaking in and violating the abstraction boundary." But as you'll see in the overall next module, you're going to have to have very different underlying data structures, and we want to be able to write the same code over and over again. At some level, what we're doing here is we're building a map implementation that can be a linked list, a hash-based map, a list-based map, or a tree-based map, and what we want is this code right here should not change. We should say, "Hey, give me a map. We got a map entry; we got a map iterator. Those are all part of the contract that we have with the object—be it a linked list, tree map, or hash map." We're going to do a `put`, `put`, `put`, `put`, `dump`, `get`, `get`; now we're going to iterate. The hash won't even have a head and a next—it's not going to work. We're going to have to say, "Hey, there's this abstraction: give me an iterator for your map." We don't know what's in the iterator; we don't need to know what's in the iterator. The only thing we need to know is it has a method called `next`. That's it. We're basically saying, "Let's get started: give me an iterator from the map." Call the iterator method, passing the map instance as a parameter, and give me back an iterator. Then we write a `while` loop and we say, "Hey iterator, give me the next thing." It is up to the iterator to start at the beginning and then advance, advance down, and when we get `NULL` we break; if not, we print key and value from the `cur`. Now `cur` is of type map entry; there's a `map_iter_next` and `cur` is what we get back from iterator. We get from `iter->next` we get back a map entry. If you recall, `key` and `value` are `public` in the map entry, so we could have had you hide those behind sort of getters and have a `get_key` and whatever and name those underscore, but we're just going to leave them `public` attributes for now. If we really were implementing Java—I mean right now we're kind of hardcoding this string key/integer throughout—so it's going to be okay. Then of course we call the destructor on the iterator once we're kind of done with that loop, and then we call the destructor on the overall map. This code should be roughly the same when we go from linked list, hashes, to trees. This is the moment, and it's this iteration pattern.

I'm going to do a bunch of pictures. I've been drawing some pretty complex pictures on these things, but by now the whole pattern of what `next` means and `prev` and these things being `NULL`, a doubly linked list and the `key` pointing to another little statically allocated thing, and the `head` points to the `tail`, and `head` and `tail` and all that stuff—I'm just going to for this section really simplify these pictures to say, "Look, there's a variable called `head` somewhere, and it points to `z = 22`, then it points to `w = 42`, and that's the last one, and that points to `NULL`." I'm going to really use a simplified representation of a linked list going forward.

If we review what we don't want to do—we do not want our calling code to know about `count`; we do not want it to know about `head`; we don't even want it to know about `next` within the entries. We don't want to know that. We do want to know about `key` and `value`. In our calling code where `map->__head`, `cur->__next`—no, no, no, no, no—that's not allowed. Those are `private`. In our calling code, if we're looking at things that have underscores, technically we could do it because there's nothing in C that's stopping us—we create those things—but we don't want to call `head` or `count` because then if we change when we're doing a tree map, `head`'s not there anymore; a hash `head`'s not there; `next` doesn't work. We got to hide that; we got to like wrap it; we got to create a strong abstraction around this notion of starting a loop and then iterating one iteration of a loop and then ending the loop. We have to abstract that away. This is the concept of separation of concerns: our calling code does not need to be concerned about how the object can be looped through. We need a generic notion of looping.

You can think of the iterator object itself as a thing you create and it sort of starts at the beginning, and then you hit it—boop—next, give me another one; give me another one; give me another one. Inside the iterator, the state is changing—it's like advancing—and it just gives them to you one at a time; you can't ask it for the same one once it's been given to you. It's sort of like ratcheted down to the next one.

If we look at this Python code, we start with a dictionary: `A` maps to 1, `B` to 2, `C` to 3, and we print it. There's the dictionary. We say, "Oh, let's convert that to a list"—and that list is the keys—which is `A B C`. Then we say, "Give me an iterator from that dictionary." We print that out and we print the type of it: it is of type `dict_keyiterator` object. The iterator itself is not the entire dictionary; it is not a list of all the keys. It is an internal structure that Python is going to maintain, and then we're going to poke it by calling `next`, `next`, `next`. The whole `next` thing—that's probably calling an internal method like `__next__`. `next` is part of the Python language. If you look at the `while` loop, it's a `while True` loop. We say `item = next(iter)`—so that means give me the next available item in the iterator and then advance it, and if we're past the end, return `False`. I say if `item is False: break`; otherwise, I print the item. I'm getting the items `A`, `B`, and `C`. The key thing here in Python is the iterator is something that's created; the iterator doesn't contain all the data; the iterator contains pointers inside of it so that it knows what to do next, and we repeatedly probe the iterator with the `next` call to get the next thing, and that both advances, returns, and indicates when we have run out of things. It's weird because we're so used to say like `for blah in blah` or `for this that`, but that's not how iterators work. Iterators want this `next` thing to happen. The C code to do the iterator: you create it, you loop `next` through, and the C one is going to look pretty much the same as the Python one.

If we look at the `map_iter` structure, it is going to have the kind of things that we've needed; we just are going to pull them in. The concept of `current`—like we've used the variable `cur` in the past for these loops—is in the `map_iter` structure and it's `private`, so we've moved that from a variable that was in the main scope to inside this and made it `private`. The only `public` things we have are a `next` method and a `del` method. Now we have a simple contract: you can see our kind of outside contract for this class is it's created by the map class, but once it's constructed, `next` and `del` are the only thing that you can do with this—that's it. Then we get to decide inside this class, and so when we construct it, we're basically going to start it: we're going to allocate the right size; we're going to take the `current` and point it at the first item, pulling from the `head` of the linked list; and then we're going to set the two methods `next` and `del` based on the address of the implementations of the functions that implemented it, and then we're done. Because we're inside of the map and that's `map_iter`, this is what you get when you go `map->iter`—you get this code. We're totally allowed to do everything `private` with map because again the developer of the map class is the same person or team that's developing `map_iter`, and if we wanted to change `head` to `x` we could because we would just go inside all our code and change it. But `head` is not exposed to the calling code, so they wouldn't notice that change. That's the key.

At the moment the constructor is called before the first call to `next`, this is what the `map_iter` looks like: `current` is pointing to the first item in our linked list. Then the `while` loop starts and it calls `next`. You'll notice that it's kind of got this weird thing where it grabs the `current` and that's because `current` starts at—we could have implemented this differently, but the way I did it was `current` is pointing at `head`, and I have to for the return—it's got to return at the first call to `next`—I grab `current` and then I advance `current` so that at the moment that it returns, the return value is `b = 14`, and `current` now points at `21 (d = 21)` preparing for the next call to the `next` function. Then it comes in and `r_val` grabs `21` and that's what we return, and then we advance to `19`. You can kind of see `r_val` and `current` chase each other down this linked list. We return `f = 19`, and then `current` points to `NULL`, and then we notice that `current` is `NULL` and then we return `NULL` to tell our calling code that we are finished.

To start the iteration—to prime the iteration—we call the map object and say, "Hey, give me an iterator for the map," and we get that back and we're going to store that in our variable `iter`. Then we're going to start an infinite loop that says `while (1)` or `while True`; `cur = iter->next(iter)`—give me the next one, which the first time through is going to give me the first one; then if I got a `NULL`, I'm done with the loop; otherwise, I print the key and the value of the one I got, and then I go up and I iterate to the next one, print it up, print it up, print it up—oops, I got a `NULL`—and then I delete the iterator. This is super equivalent to what we do in Python where we say `x = give me the iterator for the dictionary X` and the variable `it`; then `while True`: we advance to the `next` of `it`, otherwise give me `False`; if we got a `False` we're done; and otherwise we printed it. These two are very, very parallel. You'll notice that Java and C++ don't do iterators the same thing, but I wrote this code to mimic Python's way of doing this.

It's been quite a long journey. We really focused on abstraction and encapsulation, and we've done it with iterators. All we've done now is we've laid the groundwork for multiple implementations of the map. We shouldn't have to change our main code anymore. We should be able to put a—we build a list map, and then we're going to build a hash map, and we're going to build a tree map. Those have increasing complexity and improved performance characteristics. Now you really start seeing why we have abstraction so that we can fool around underneath the abstraction and accomplish really cool things and get closer to what Python really does underneath of a dictionary implementation.

Hello and welcome to the last lecture in this course. We're going to talk about tree maps and hash maps. Up till now, we've built a map abstraction, we've looked at how iterators work, we've created a linked list implementation of the hash abstraction, and now we're going to go and build a hash version and a tree version of that same thing. If you recall, some lectures ago I read a Robert Frost poem—"miles to go before I sleep." That's where we're at now; we're coming to the end of this "miles to go," although as you'll see, the end is really just the beginning of the next phase. With a little foreshadowing, if you have been with me for a very long time—all the way since Python for Everybody, which for me was recorded a number of years ago already—this is the first complete piece of code that I showed you, and that was the code to count the number of words in a file by splitting them, then creating a dictionary, and then counting them. We're going to finish this lecture by implementing this in C, but I'm getting ahead of myself.

The idea here is we're exploring different key-value implementation alternatives. We built an unordered Java-based hashmap, which is like a Python 2 dictionary. If you recall, Python 2 had unordered hashmaps, which meant you sort of ended up with your stuff coming out in a random order—it was the same order but every time you inserted something, the order might change. Now Python 3 (later versions of Python 3) tend to be ordered, which are more like the list map that we did. We're going to have a map that is sorted—that's more like Java's `TreeMap`—with an iterator, and it is sort of Chapter 6.5 of the book. It is a combination of a tree map and a linked list map, but Java doesn't have such a thing, which really kind of surprises me; they got a `TreeMap` and they got a `HashMap`, but they don't have a linked tree map or a linked map. So here we go.

These two abstractions—two implementations we're going to build—you see them in Python, you see them in C++, and you pretty much see them in Java as well, but we're going to do our own thing. I would say to you when you're writing this code, I don't want you to think that when I wrote this code that I gave you with samples or when I wrote these slides that it was easy for me. The concept of trees and hashes are pretty straightforward, but then you got to solve the little problems of how to take the previous and hook it to the current and hook the next to the next—the current next to the next from the previous. You got to draw pictures. This is actual picture that I drew. I really wrote all this code from scratch—I mean, I didn't come up with the idea of a tree from scratch, but I wrote this code from scratch. You can see that when I was building the tree map, my goal was to find the right place in the tree to insert the next item. I've got this 1, 3, 5, 7, 9, 11, 13—I kind of constructed this tree that was in order. I was trying to figure out where I might put 4 and where I might put 8 and where I might put 14. Then I had this notion when I was writing the picture—you'll see I had the words "lowest node greater than" and I crossed them all out because that wasn't enough. When we get there, I have the "lowest node greater than" and the "greatest node less than," and I've got to get both of those things. As we work our way down the tree, we got to keep track of these. I'm getting way ahead of myself. Like many data structure programming tasks, if you can draw the picture, it makes a lot of sense. You see the hash map—which is the first one we're going to do—that's really just nothing more than a bunch of linked lists. A hash function picks the head; instead of one head, it has in this case four heads. That one turns out to be easy, and that's the first one that we're going to do. But when I wrote this, I mean, I knew what I was doing; I knew what a tree was, I knew what a hash was—that's the easy part. The hard part's writing the code. Taking the code from someone else—like if you're taking it from Python or C++ or Java—that's easy; thank heaven they wrote it and they tested it, and we have nice tested working implementations. You shouldn't have to write this stuff in most languages, and so we're just understanding how to write it. But if you do it right, you're going to make mistakes, and you're going to be 80% right but then it's going to be real hard to debug this stuff. Part of what you need to figure—you need to accept the fact that you're not likely to write it perfect the first time, and debugging is difficult. You're going to print out a bunch of like `%p` and hex values and stuff, and you're going to just go through it slowly: "What did I do wrong?" Because the main programs for the programming assignments that I give you are really kind of like unit tests; they're sort of pushing your implementation to see if it's capable of handling all of the common situations. Don't stress if it doesn't work right away. My implementations didn't work right away; they failed. If you're going to go to some website and get the solution—I mean, if that's your goal, just go to Python and make a dictionary. Your goal is to struggle with doing something that you understand. You know how to do it; you know what a tree is; you kind of know that you got `prev`s and `next`s and `left`s and `right`s. But you still got to write the code, and making one or two mistakes and then fixing those one or two mistakes is essential to understanding.

With that, up next we're going to talk about the hashmap.

So now we're going to talk about a hash-based implementation of our map. This is the answer to the world's most common programming interview question. But we're going to do hashmaps and then tree maps—tree maps are harder. Hashmaps turn out to be beautifully simple, and that's kind of the reason that everyone likes these interview questions: the interviewer can remember the answer; a tree map they might have trouble remembering. It's the perfect thing in an interview to say, "Draw me a hashmap," because they know they still remember the answer from when they went to school; they'd have to do a little review to get the tree map right.

Let's talk a little bit about our hash map implementation. It's got a weird order, and once you see the data structure internally, it'll be clear why there's a weird order. It is like a Python 2 dictionary and it's like a Java `HashMap`—it's very similar to both of these things. I'm guessing the code we're going to write is very similar to when Guido made his first dictionary. It's going to have extremely fast insert and lookup, just like Python 2 dictionaries and Java hashmaps. It's going to be iterable like Java's and Python 2's dictionaries and Java's hashmaps, and it builds on linked lists surprisingly—it's really easy to build a hash list hashmap if you understand linked lists. It's covered in Chapter 6.5.1 and 6.6 in Kernighan and Ritchie; 6.5.2 is literally the hardest part of the book, and that's why we kind of start with 6.6 and then kind of go back to 6.5.

Let's take a look at our data structures and how we're going to go from the list map to the hash map. Our list map is pretty simple: we've got the entries in the map which are key-value (which we've decided are going to stay `public`), we've got the `prev` and the `next` for the map entry (which is just going to link these things together), and list map itself—it's got a head and it's got a tail and maybe a count and a few other things, and then the methods, etc. Because we've done encapsulation, the hash map entry—if you look at it, it's pretty much identical, and that's because the entries in a hashmap are just part of a linked list. The key to the hashmap is there's multiple linked lists, and we see that in `struct hashmap`: `__buckets` says how many buckets we have. In a more sophisticated hashmap implementation, we would have the number of buckets grow as size grew and the list got too long—that's called rehashing—and we're going to keep that out of our conversation. But we're going to have a number of buckets, and in this case it's going to be eight. Those are called hash buckets, and then we're going to have heads plural—we're going to have eight of them—and tails plural—eight of them. Within a particular head and a tail, it really is a linked list. As you're writing the code for the hashmap, go back to the list map—I mean literally copy the list map code and then change the singular to plural, and you'll see some of the things I show you in the actual code.

If we look at how a list map looks, it's got a head and it's got a bunch of entries that have `prev`s and `next`s—I'm not even showing the `prev`s and the arrows; I'm just showing the `next`, but assume there's always `prev`s there because it's a way for us to link things in. If you look at the hashmap, you take the actual key, you run it through a hash function which creates some big number—no matter how it works, it is just a number. No matter how long the key is—it can be one character or 2,000 characters—eventually the hash runs a calculation that gives us back a number, sort of a pseudo-random number that is equally likely. There's a whole science of hashing, and then we take a modulo. In this case we have four buckets, so we take this hash calculation modulo 4 and that gives us a number from 0 through 3. With that number, we pick the linked list, and then we add it to the linked list just as if we were doing this with a linked list. Once we've done the hash and we picked a bucket, it really is exactly the same as a linked list. A hashmap with 4 buckets is the same as 4 linked lists, and you pick the linked list by the hash computation. The hash computation is deterministic and predictable, so wherever we put 'D', it's going to be in bucket 1, and we can look it up in bucket 1, we can store it in bucket 1, etc. For inserting 'M = 90', that's going to hash into bucket 2, and we're going to put it in that linked list. It is beautifully simple.

What is a hash calculation? This is actually from my PostgreSQL for Everybody course. Basically, hashing maps large data items to a single number, and these are called hash values. The whole concept of a hash function when used with a modulo—in this case I've got 16 modulo 16 in this picture—it maps a big string into some fixed number of buckets, and often the buckets are powers of two but they don't have to be; it's really a modulo operation. There's a whole science of hashing and hash functions, and it turns out hashing and hash functions are a big part of security and digital signatures and all that stuff. There are people who spend their whole lives researching how to build good hash functions. There's this SHA-256 compression function—you can go look it up—you can see what's going on here: the arrows are shifting and the plus with a circle is exclusive ORs, and they show you the shifting and the exclusive OR. They give you a diagram of how these things shift and exclusive OR, and they're taking the pieces of a value; it's computed in a loop and updated, and what they're showing you is what happens each iteration through the loop. The idea is we are going to take a string (character array) and we're going to take a number of buckets. The idea of a hash is it is just some integer number, and we're going to go through each of the items—each character in the string—that's the `for (*s; *s; s++)` and we're going to take the current value of hash (in this case we're going to shift it three to the left) and then we're going to exclusive OR it with the character we're looking at. You can say "shift 3, exclusive OR, shift 3, exclusive OR"—you could think of it as an accumulation, but the exclusive OR is a nice form of accumulation in that it increases the pseudo-randomness of this thing. Exclusive OR just turns out to be a super valuable calculation. This loop is going to run many times, and we're going to print it out. You're going to see the hex—if we're just taking the letters "Hi," you can see kind of the internal hash value growing and changing, and you can kind of see it going from right to left as it sort of grows. New data is being put in bitwise—it's a bit exclusive OR—but at the very end it says `return hash % buckets`, which takes the modulo operator of the number of buckets. In this case I'm going to be using eight buckets just to run the hash function—give me the bucket for this string. You can see me running different things on the right-hand side and getting back the ultimate final buckets: "hi" goes in bucket 1, "hello" goes in bucket 7, and "world" goes into bucket 4. This is really inspired by the shifting and the masking, but I've simplified it so you can kind of see what's going on. In our particular hash, it's good enough for our purposes, but it's probably going to have collisions when treated against a whole series of random data; it's not going to be as good, and that's where a fancy hash like SHA-256 would be helpful.

Now that we understand the basic data structures and how hashing functions work, up next we're going to take a look at actually building a hashmap—or at least adapting our list map and turning it into a hashmap.

Now that we understand what a hash function is, we're going to actually build our hashmap implementation. But what we're really going to do is make a copy of our list map code and change as few things as possible. You'll be impressed with how easy this really is if you have a bit of working list map code.

This is the new constructor, and I can call your attention to the changes. Remember we have a number of buckets—we have however many heads, however many buckets we have—we have eight heads and eight tails. In the constructor, we're going to allocate a hashmap. It's not that big; it's still got the functions for our encapsulation—`put`, `get`, `size`, `dump`, and `del`—that's not changed at all except it's called `hashmap` instead of `list_map`. The buckets is set to 8; we're going to initialize all eight buckets to head of `NULL` and tail of `NULL`, because remember this is just eight linked lists. `count` we set to zero. Pretty straightforward, especially if you understand the hash list. If you don't, go back and watch that lecture; don't just go, "Oh, I didn't understand what hash list was, I'll just keep on not understanding and use ChatGPT." If you have and understand a working hash list, this is easy, easy, easy.

We've been using `list_map_find` before, and all it does is it finds a hashmap entry if it's already there. We send in the whole hashmap `self` (which is very Python object-oriented pattern where the first parameter is always `self`), we have a key we're looking up, and then we're telling it to start in a particular bucket—and that's the real change. If you have `hash_list_find`, it doesn't have a bucket; `hashmap_find` has a bucket. This code is exactly the same as `hash_list_find` except instead of starting at `head`, we have an array of heads and we use `bucket` to figure out the thing, and then we loop through it. We're in the right bucket—something above us figured out what bucket to go through. If we look at `hashmap_get`, which is taking a key and having a default and having a `self`, we say, "Hey, compute the bucket from the key and however many buckets we have"—which in this case might be 8—and then we do a `struct hashmap_entry *r_val = find(...)` passing in the bucket. If the return is `NULL` from `find`, we return the default; otherwise, return the value. Again, there's one line changed between the code from `list_map_get` to `hashmap_get`.

Let's do a quick review of what we do in `map_put`. This is not the `hashmap_put`; this is `map_put`—this is our list map `put`. We call `find`; if we find it, then we're just going to update the value and we're done. If we don't find it, we allocate the new entry, we set its `next` to `NULL`, and we link it into the list. This is the place where you should be drawing a picture. If the head is `NULL`, that means we have an empty list; `self->head` is this new thing. If `self->tail` is not equal to `NULL`, we've linked it at the end. Then we're going to update the tail, etc. Draw these pictures, and these are the parts where you'll mess it up; you will get these wrong, and it's okay to get these wrong. Put like a `printf` statement in every line here if you're having trouble, and you got all the cases in this nice little four lines of code that captures the cases.

For `hashmap_put`, we have a bucket; we're going to run a hash computation to figure out which bucket it is; then we're going to call `hashmap_find` and we just tell it to find it in the bucket (so in the linked list sub 3 or sub 4 or whatever); if we found it, we update the value and return; otherwise, it's time to insert. We allocate a new one, we set its `next` to `NULL`, and we know which bucket it is. In this previous code, it was for one linked list; for this current code, there's eight linked lists, but we already know which linked list we're dealing with. Literally, you can take the word `head` and change it to `head[bucket]` everywhere you see `head` here; you can change it to `head[bucket]`, `tail[bucket]`. Literally, when I wrote this code, that is exactly what I did. I did it slowly not to mess up, and of course the compiler helped me if I forgot something. That's as simple as it is to transform the `put` from a list map to a hashmap.

Of course, the `dump`—we have to do a little bit differently; we want to show all the buckets, and so we're showing what bucket it is, the key-value pair. But other than that, it's really pretty straightforward stuff to do the `hashmap_dump`. Remember I told you that writing a debug tool is essential, so you can change your main code to `dump`, `dump`, `dump`, `dump` because you'll mess it up—you will not write this code perfectly, and you need to be able to debug it.

Now let's take a bit of a review of the list map iterator. Recall that the iterator is its own object. We've got the entry, we've got the iterator, and we got the map itself. The map iterator is allowed to do all the internal stuff because whoever is writing these things is writing them as a group, so we could think of it as like a `protected` value. The essence of the map iterator is a `current`. We're going to call the public part of it is `next` and `del`, and the private part is what the `current` thing is, because we're going to—we don't get to see the `current`, but we can use `next` to get the `current` back. The idea is as we can call `next`, `next`, `next` rather than looking at `current`. Recall that the way the iterator works is you ask for the iterator and then you hit the iterator with the `next` and you go until you're done, and when you find something you print it out. We can do the same thing in C as well as Python.

If we think about how to do the iterator for a hashmap, it's a little different. We must start at generally the first bucket and we must move through all the buckets eventually. We got eight or four linked lists; we got to go through all of them and we got to go down each of them. If we're looking for the next item, we got to skip empty buckets. We've got a bit of a complex `while` operation. One of the things we're going to do is when we create the `map_iter`, we are going to store a reference to the hashmap. When we construct the `hashmap_iter`, we're going to know which bucket is an internal value, `current` is an internal value, and `map` is an internal value which we're going to use to remember that map that we're an iterator for. Then we're going to have a `next` and a `del`.

This is the constructor: we're saying make an iterator given a hashmap. We make the `iter` structure; we remember a pointer to the map in case we're going to need it later; the `current bucket` we're going to look at is zero, and the `current map entry` is the head of the zero bucket; then `next` and `del` are just encapsulated methods, basically, and then we return it. Now that first bucket may or may not be an empty list—you know, there might be just one bucket; the third bucket might have a list in it, and 0, 1, and 2 won't have anything in it. We're starting at the top bucket, and our `current` is pointing to the head of the first bucket, which may be `NULL`.

The tricky bit is the `iter_next`. We're given the `map_iter`; we don't get map, but we've stashed map in `__map`. If `self->current == NULL`—in the old days in a list map, we knew we were done and we could just return `NULL`—but now we have to go down a bucket. So `self->bucket` (this is the iterator bucket) goes from like 0 to 1, so we increment it. If the `self->current bucket` we're looking at in the iterator is greater than or equal to the maximum number of buckets we have, we've now got to the last bucket and we return `NULL`. Then what we do is we say, "Okay, that must mean we have more buckets, so we say `self->current = self->map`"—that's our little stashed version of the map—and we're going to go—we've already incremented `self->bucket`—and so we're going to grab the next `head` and then we're going to loop up to the top. Now at this point, if that bucket is empty, we're going to do it again, and we're either going to go through this `while` loop enough times until we either have exhausted the buckets or we have found a bucket that has an entry in it. Then we got to do a little trick: grab the `current`. The only way we're coming out of this loop is if `self->current` is not `NULL`, because if `self->current` was `NULL`, we would have whiled our way through and then return `NULL` eventually after we exhausted the buckets in the `while` loop above. So `r_val = self->current`; if `self->current` is not equal to `NULL`, we're going to go to the `next` and then return `r_val`. I've given you the code—go through it carefully. It's tricky to write. What I would do is I would print this code out and draw the picture—draw the picture.

Let's take a look at a hashmap iterator in action. This is what it looks like when we've just constructed and we're in the first call to `next`. `current` is pointing at the first item in the first linked list—the head of bucket 0. We'll fall through; we look at this `self->current` value and it's not equal to `NULL`, which is great—which means we have something to return, so we don't have to go through the sort of scanning across null entries. We skip the `while` loop and we simply set `r_val = self->current` and if it's not equal to `NULL`, we advance that and then we return `r_val`. At the end, it looks like this: the `current` has been advanced to the next thing we're going to return on the second. The first call returns `f = 19` (that's the `r_val`) and the next thing is going to be `h = 17`. Now we give it back to the calling code and away we go.

Now we come in the second call. It's going to do kind of the same thing: `current` is going to have pointed to `h = 17`; it's not `NULL`, and so we simply take `r_val = self->current` and then we advance it. As long as `current` is not equal to `NULL`—and because it was pointing to `h = 17`, it is—we're going to advance. But now as we exit this second call, `current` is going to be `NULL`, but we're going to take care of that on the third call. `r_val` is `h = 17`, and `current = NULL`. Now we're done with the second call.

Now we come into the third call, and in this situation we are pointing at the zero bucket and `current` is `NULL`, so the `while` loop is going to take over. `while (self->current == NULL)`—which is true right now—we are going to run the code: `self->bucket++` which is the bucket number in the iterator, and we're going to ask: is the bucket number in the iterator greater than or equal to the number of buckets in the map? If we are, we're done—we're at the last one—but we're not, so we're not going to return `NULL`. We're going to say `self->current = self->map->head[self->bucket]`. We're going to go down to bucket 1 now, and we are going to make `current` point at whatever the head of bucket 1 is. That's okay; we found an empty bucket because remember I said you got to skip empty buckets. But we're still in the `while` loop; `while` goes up, says, "Oh, `self->current` is still `NULL`"—I mean I just moved to the next bucket but `self->current` is still `NULL`—so I add one to the bucket; the bucket becomes 2; we check to see if we're done—right? If it's greater than or equal to `map->buckets`, return `NULL`—which it's not, because we are at bucket 1 and `self->current` is equal to `self->map` (remember map is our remembered version of the whole map, so we can see all the heads because we got to work through the heads). Now `self->current` points to `b = 14`, and now the `while` loop goes back up and now `self->current` is not `NULL` because it's pointing to the `b = 14` item. It pops out of that `while` loop and drops down and says `r_val = self->current`, which was `b = 14`, and then it advances: is `self->current` and `self->current` becomes `NULL` again. But that's okay because we're going to return `r_val = 14` on the third call.

Just to review: we returned `f = 19` on the first call, we returned `h = 17` on the second call, and returned `b = 14` on the third call. Now it's going to loop back up and we're going to see the fourth call. The fourth call is going to come in and `current` was `d = 21`, so it's pretty simple—we're not going to run the `while` loop at this point; we're going to return `d = 21`; we advanced `current` so `current` is now pointing to `NULL`. Now in the fifth call, `current` is `NULL`, but now that's going to trigger us working in the `while` loop; we're going to add one to the bucket; the bucket is going to become 4, and we say if this bucket inside this iterator is greater than the total buckets in the map, return `NULL`. We're now done. The fifth call returns `NULL`, that tells the calling code that we are at the end of the list.

If you keep yourself straight and you draw pictures like this and you think it through, this is a surprisingly small amount of code to build a complete iterator for a hashmap.

I kind of mentioned this in passing, but we still have more work to do: a thing called rehashing. It's not that hard, and feel free to try it at some point. If these linked lists get too long, our performance starts to suffer. One of the things that hashes do is in the middle of an insert, they'll have something we call a load factor, and it's like, "Whoop, these buckets—we have each bucket would have a length, and we might check all the bucket lengths and if it got to be like over 10 or 15 or something, we would have to rehash these things." You don't have to reallocate; you just have to make go from four buckets to eight buckets, and then you recalculate the hash modulo 8 and figure out which bucket it belongs in and reconstruct all these things. It's not impossible to do a rehash—doubling the buckets and reducing the average chain length—but we are not going to do that in this particular thing because we're going to keep it simple.

The hashmap iterator, while complex, is surprisingly simple. It's really very similar to the list iterator. The key thing is we've got to have that `while` loop that sort of skips—if we're at the end of one list, it's got to get to the beginning of the next list, and it's got to skip empty buckets. This is why you can see that the things in the list are in somewhat random order—the buckets, the mapping of any key to any bucket is in random order. This is why when you think of Python 2, we can look in Python 2 and we say, "Oh, if you iterate through a map, they come out in the same order but there is no predictable order." But if you do it twice, you're going to get the same order, and the fact that the order might change if you do inserts or deletes—that has to do with the rehashing.

We're kind of at the point where we have built the two foundational types of Python 2.0: we've built a list and we built a dictionary. But next, we're going to move like to Python 3.0 and start creating a linked list that maintains sorted order and can be iterated in key order—and so that's going to be our tree.

Up to now we've done all the easy stuff, so it's time to do the linked tree map, which really is kind of a modern flexible key-value store. This is a nice key-value store that you would want to use if you were a software developer. Our linked tree map is ordered like Python order dictionaries; it stays sorted, meaning that not only does it stay in order, it stays in sorted order. We insert things and they go in in order like a Java `TreeMap`; you can be iterated like a C++ map or an ordered dictionary—but not a Java `TreeMap`. This just boggles my mind why you can't, but we'll talk about actually why they didn't do it—but it's not that hard. We're going to have fast lookup, so the problem with a list map is it's got a lot of nice features and we can make a sorted list map, and we're going to in this section, but the problem with the list map is lookup is slow. We're going to actually pretty much use the tree part to do fast lookup. You can see this in 6.5.2 of the textbook.

We are going to do something that's pretty common in data structures, and that is we're going to maintain two separate structures for the entries, and they're going to maintain simultaneously a sorted linked list through the entries and a binary tree. We're going to look at them separately and then we're ultimately going to find them together—we're going to put them together.

Let's talk about what a tree is. A tree is a structure that the tree map has a `left` and a `right`. The things to the left are things where the key is lower than the current; so `h = 42`—the question is where would 'a' go? 'a' goes to the left; where would 't' go? 't' goes to the right. The idea of the tree is that whatever entry you're in, there's a key in that entry, and then you can either go left or right based on the comparison of the key. Instead of having a head and a tail, there is just a root—the root is the top entry of this tree. Then there's a series of left and right choices that you make, and each entry has a `left` and a `right`. The tree map entry has a key-value pair, and we're going to keep key and value as `public` because it's just an entry. But now there is no `next`—right? This is why we are using abstraction because we're not even going to give them `next`; we're going to have a `left` and a `right`, and we're not going to show that; we're not going to let people see that. We're just going to give them a set of methods to mess with our tree map, and we're going to deal with all this stuff, and we need a `left` and a `right` to do it.

Just taking a look at how it works: let's just say we're going to insert in this tree a 'G' equals 25. It's got a key of 'G' and a value of 25. What you do is you start at the root and you compare it, and you say, "Oh, 'G' is less than 'H'," so we're going to go down the left-hand side. You can think of it as you're walking down the left-hand side; then you encounter 'D' equals 8, and you're like, "Okay, 'G' is greater than 'D'," so we got to take—it's like driving a car: turn right at intersection 'D'. We do, and we're working our way down, and now we have—we're looking at intersection 'F' and we've either got to go left or right. 'G' is greater than 'F', and so we're going to go to the right, not the left, and so we do. That basically is the path that we took. To insert 'G' into the tree, we find the greatest value less than, which is 'F', and you're kind of inserting it if you think about it between 'F' and 'H'. The next higher one in the tree is 'H', and the next lower one in the tree is 'F', and that was the trip we did. I like to think of this sort of trickling down the tree and making these decisions as almost like a Pachinko machine—you hit the balls, they go dinging—it's not random, of course, it's very precise, but it is kind of like you stop at the top and you make a bunch of binary left/right decisions, and eventually you find yourself somewhere at the bottom.

If we look at `tree_map_put`, we are going to start at the root and then we're going to do a comparison. If we find it, the comparison is going to be zero; we update the value. If we don't find it and it's less than, we're going to go left; if it's greater than, we're going to go right. This is basically the idea: this `while` loop will trickle down the tree going left and going right, and it will either find the value if it's there—like if we're looking for 'F' we'd have found it and we would have stopped and returned—if we're looking for 'G' we won't find it, but we will find where we're supposed to insert it. As long as the tree is correctly maintained, you will either find a match or you will find the right place to insert it. The tree is not guaranteed to be balanced; there are further algorithms that can make the tree balanced, but the key thing is that the order will be right. By inserting following these rules, following this algorithm, the order will be right, and you will always find the right place to put it or you will find a matching place. Think about how dictionaries work: you say `x["hello"] = "something"`; well, there's either going to be a "hello" key in there or not. If there's not, we're going to put it in; if there is, we're going to update it—and that's what this code does.

We're going to create a new tree map; we're going to put 'H' = 22, and then we're going to do 'H' = 42 (which replaces 'H'), then we're going to do 'D' = 8, then we do 'B' = 123, then we're going to do 'F' = 6. It turns out I'm kind of doing this in order so it doesn't get too long on the page. Then I'm going to do a `dump`—and remember how important a debug is. When I first wrote this code, you can dare bet that I had `map_dump`: it was `map_put`, `map_dump`; `map_put`, `map_dump`; `map_put`, `map_dump`—so I could like see what it does. The `dump`, if you look at the `dump`, then we put in 'K', 'M', and 'J', and then we `dump` it again. If you look at the map output, you see that the map output has these 'H' = 42 and then it's kind of trying to give you some sense of the treeness of it—meaning that the 'B'=123, 'F'=6, and 'D'=8—the number of vertical bars tell you how deep in the tree you are. You can see that the immediate child nodes of 'H' in the second dump are 'D' and 'K', and the child nodes of 'K' are 'J' and 'M'. You can draw this all up. The idea of my `dump` code is I'm trying to sort of draw you a tree.

Here is the `dump` code. This is very different, and literally—well, I talked about recursion and functions and talked about stack frames and stuff like that—but if you go all the way back to Python for Everybody, I delay talking about recursion until there's a real value for it, and it turns out this is a beautiful use of recursion. If you didn't write this recursively, you'd probably have to write your own stack, and that would be like a bummer. We're going to recursively go down the tree and we're going to keep track of the depth. The idea of the depth is it tells me how many vertical bars to print. We come in and we're pointed at a particular place in the tree (maybe the root, maybe the top one), and depth is going to be zero. If `cur` is `NULL`, we're done. A key thing to recursion is you've got to have a way to get out, so if we get to the end of some tree subtree and we get to a `NULL`—we go left or right, it's a `NULL`—don't print anything out, just you're done; you've gone one beyond the leaf of the tree and `cur` is `NULL`, so just return. Then what we do is we have a `for` loop depending on `depth` that prints vertical bar space—that spaces it over—and we're going to go down the left tree, and then we're going to come back, and we're going to down the right tree. This is what's called a depth-first search, for those computer science nerds. We're going to go down the left, and you'll notice that when we go down the left, if the left is not equal to `NULL`, we are going to `dump_tree` on the left with depth equals `depth + 1`. If we start with a depth of 0, that's going to become 1, and then if we recursively go down further then it's going to be 2, and then when that recursion comes back, if `cur->right` is not equal to `NULL`, we're going to `dump_tree` on the right. What you see is `dump_tree` on the left recursively—which means go all the way down the left, then come back up, then dump the right node, then come back up, go up again, and dump the right node. You see this like how the order—this is a depth-first search of 'H': we're going down past 'D', then we're going even further past 'B', and then we're coming up from 'B' and we're going back down from 'D' to 'F', coming up from 'F', then we come up from 'D', then we go across 'H', and then we go down to 'K', but then we go to the left of 'K' which is 'J', we go back up, and then we go to the right of 'K' which is 'M', and then we go back up, we go back up, and we're done. The calling sequence to this is `tree_map_dump(self->root, 0)`.

I will say this: when I wrote this code the first time, I had `printf`s all over the place. Now I pretty much know how to do a depth-first search of a tree, but still—you in a debugging—sometimes sometimes you make your tree incorrectly and your debugging is like, "Huh, that doesn't look like what I thought it was gonna be." Don't be ashamed if you have to put `printf` statements in all over the place. First, get your `dump` working; just make sure your `dump` works because then you can debug everything else with the `dump`.

`get` is pretty simple. We've got the default, we've got the key, and we've got the tree. We're going to start a `while` loop where we're going to go down left, right, left, right, left, right. We're going to start at the root; we're going to compare the key to the key we're searching for at the current key; if they're the same, then return the value. We could do this recursively but you don't do recursion if you don't need to. If the current key—if the key we're looking for is less than the key we found—we're going to go down the left; and if the current key otherwise, we're going to go down the right. You can see this thing is just going to pachinko its way down—tink, tink, tink—to the right spot. If it gets to `NULL`, then we return the default. Remember this is like a dictionary—if the key is not there on a `get`, we return the default. You can see why Guido van Rossum in Christmas 1987 created a function called `get` which looked for a key and took a default value, because this code is—what I'm going to return `NULL` and then I have an `if` statement? Heck no—just passing a default. If you get to the bottom of the tree and you haven't found it, return the default. If I want it to be `NULL`, I can make the default `NULL`; away we go. This is beautiful—this is beautiful.

From that beauty—both the `dump` is beautiful and the `get` is beautiful—the iterator is a pain. You just can't easily build an iterator for a pure tree if you have nothing more than that tree. A list map can support an ordered iterator—we saw before; a hashmap can support an unordered iterator—but a tree map cannot support an iterator without building some kind of a stack. The problem is the concept of `current` is just so complex when we're doing recursion; the concept of `current` is just so implicit—it's actually in the call stack. The notion of `current` because there's really when you're doing the `dump`, you have a call stack of `current`s, and then when you go back up the call stack back, you're getting a different `current`—so you're switching back. You either have to make your own stack of currents. You could build an iterator for a tree but you'd have to build a stack, so a lot of folks sort of don't want to do that. We could build a stack but we're not going to. What we're going to do is we're going to do a technique for our iterator that is a common technique when you have a data structure that almost does what you want and then you have another data structure that does what you want—you combine them.

If you look at this tree, there's a lot of nice things for searching, for replacing, for inserting, and it does all that very fast because it's actually log n—the height of the tree is log base 2 of the number of items in the tree—so it's log base 2-ish, so it's super fast. All my trees are small, but if these trees get big, they're super fast—goes down, pachinkos its way down to the bottom really fast. But I can't easily build an iterator. What I'm going to do is I'm going to add to this a linked list, but I'm going to have the linked list simultaneously working with the tree. Each of these items is going to have a `next` and a `prev`, and a `left` and a `right`. We're going to almost write the code mentally independently for the tree code and the linked list code. We're ultimately going to combine these things together; there's not a separate linked list and a separate tree—it looks like this in a linked tree map. Think of each one of these things having a `next` and a `prev`, and a `left` and a `right`, and we maintain them in such a way when we're doing inserts that everything works perfectly. We're going to simultaneously maintain with the same entries a tree and a linked list, but we're only going to use the list to build the iterator. We're going to make this a sorted list because these things are in order—the tree is helping us quickly find the place to put it but also where to put it in order. Let's take advantage of that. This is a sorted ordered dictionary in Python lingo.

Just remember that these entries—these `list_tree_map` entries—are simultaneously participating in a tree and at the same time, in another layer as it were, participating in a linked list. The `tree_map`—which is the tree map structure—has a head and a root, because at the same time, `tree_map` is both a tree and a linked list. The map entry is going to have a `next` and a `left` and a `right`. You just almost keep these things separate in your mind: when we're doing tree things, we're going to use `left` and `right` and `root`; when we're doing list things, we're going to use `head` and `next`. By now, these should be sort of familiar to you. This is the structure that we're going to build and maintain. Up next, we're going to build the `put` code—or this combined two-layer data structure that has a tree and a sorted linked list all at the same time.

So this is an entire lecture on the `put` method of our tree map. The essence of this is we're going to be simultaneously updating two data structures at the same time—I guess that's the definition of "simultaneously." Just before we start, this is not easy. I think it's pretty much impossible to do exactly what I'm asking you to do just use a bunch of Google searches or asking your AI bot—maybe, maybe you can—you need to really understand what you're doing. This is where a picture is so valuable. Once you understand it, the code should look very clean and very simple to you. My `put` code as I was writing it was like broken and I tried to fix it and then it was broken again, and I threw it away and I wrote it again and I drew a new picture and I wrote it and it was broken and I threw it away again, and then like poof, it was perfect. As you're writing data structure code, the notion of "it's broken"—just accept that it's broken; it's going to be broken; you're going to throw it away. That's the point, because you know that this algorithm is eventually going to work. The algorithm is not the problem—it's your implementation that's the problem.

If we take a quick look at the performance of `put`—and I've mentioned this—the binary search is log n, while a sorted list search is order n. If you have a search list of 500,000 or a million, it takes on average 500,000 lookups to find it, whereas a million-entry tree search takes log base 2 of a million—about 20. The key thing is we're going to use the tree anytime we're searching, and we're going to only use the list when we're iterating. But while we're doing `put`, we've got to maintain both the tree and the list.

We are going to have to be real careful to keep in our mind—and this is where I drew all those pictures—we got to be able to insert into an empty list (which is easy because `root` is `NULL` and you just put the thing in), then you got to find a right gap—a gap to the right of something—and then find a left gap, and insert at the beginning after you go down a bunch of lefts and go down a bunch of rights. Replacing is the easy part, as we've seen in `put`: you say if it's equal, change the value.

Let's just take a look at our data structures. We talked about these before: we have simultaneously in the entry a `left` and a `right`, and we have a `next` because we are simultaneously maintaining a sorted linked list and a sorted tree. The tree map has a `head` and it has a `root`—that's pretty much it. In our constructor, we set the `head` to `NULL`, we set the `root` to `NULL`; we're empty—we don't have anything in the tree, we don't have anything in the linked list. The empty list is easy. You scan to see if it's in the list; if you know first, we can just say, "Hey, if `self->head` is `NULL`"—and it would be the same as saying if `self->root` is `NULL`—we just point `head` and `root` to the new item. We're inserting 'H' = 22—I'm going to insert these in order so I don't run out of space on my PowerPoint slides. When we're done with this, `root` is going to point to 'H' = 22; the `left` is going to point to `NULL`; the `right` is going to point to `NULL`; the `next` is going to point to `NULL`; and `head` is going to point to the item. We have a valid linked list and we have a valid tree at the same time.

Again, this is not the whole `put` code—this is just the first part where there's some dots in there where you're putting all the data in, putting the key in, and setting `next` to `NULL` and `left` and `right` to `NULL`, etc. The first one is pretty easy—from the head and the root.

We keep doing that for a while. We put some things in there and we've got our linked list going correctly. You can just verify that you run through—they're all in order—you can take your `left`s and your `right`s, and all the things that are less than 'H' are to the left of 'H', and all the things that are to the right of 'H' are greater than 'H'. Away we go.

We're going to write some code, and what we're really going to look for—and this is the tricky part—is to find the item or the gap where the item belongs. The problem is we're going to have to link these things back up. When we are just doing a tree, it was easier because you would either find the item or find the place to link it. Trees are easier to maintain; the linked list is hard to maintain because you've got to keep track of the item that is the largest item less and the smallest item greater—that's what I call the gap. This `left` and `right` are, as we're walking down the list, we're going to keep track of the smallest greater item and the largest less item. That's what this `left` and `right` are. You can think of `left` and `right` as like breadcrumbs—we're going to throw breadcrumbs when we turn: when we're going to turn to the left, we're going to remember the `right`; when we turn to the right, we're going to remember the `left`. You'll see it in action.

Here we go. We got this tree: 'G' = 29—we're going to insert it. What we do is we compare it to 'H' = 42, and then we say, "Oh, that's a turn to the left." Now we know at least at this point the greatest—the smallest greatest value is 'H'—and so we point `right` at 'H' as we are moving down the tree. You see that you do the `strcmp`; you see what it says: if `comp` is less than zero, we're going to turn left, and then `right` is going to point at `cur` where we were. Now the next time when we're going to turn right—which is what we're going to do next—it's going to remember where `left` is. Now we're comparing 'G' to 'D', and 'G' is greater than 'D', so now we're going to turn right, but now we're going to update `left`. 'D' at this point in our search is the largest number less than—or the largest key less than—'G', and 'H' is the smallest key greater than 'G'. You see how `left` and `right` are like breadcrumbs as we're sort of pachinkoing our way down this tree. Then we compare 'G' to 'F', and 'G' is greater than 'F', and so we're going to take a right turn, and whenever we take a right turn we update `left`. Now we have actually found the place that 'G' belongs, and if you look at `left` and `right`, they are perfect for the linked list because now we know that `left->next` is going to point to 'G' and 'G->next` is going to point to 'H'. `left->next` won't point at 'H' anymore; it's going to point at 'G', and `G->next` is going to point at 'H'. When we do this, because we've got `left` and we've got `right`, we just link them in, and then we inserted into the tree and away we go. If you look at this carefully, we have a correctly formed linked list that's sorted in order, and we have a correctly formed tree, and we used the tree to get to 'F' fast, and we used`left` and `right` so that once we got to the right place (which was to the right of 'F'), we could just hook it into that linked list with no additional cost. See how pretty it is.

Now let's take a look at some other of these things. Let's take a look at inserting 'J'—well, 'J' is going to go right when it sees 'H' because it's greater than, it's going to go left when it sees 'K' because it's less than (I'm inserting 'I', not 'J'), it's going to go left when it sees 'K' and it's going to go left when it sees 'J'. When it's done, you got `left` is 'H' and `right` is the right value—the largest value less than and the smallest value greater than. That would probably be a more mnemonic name: "largest value less than" and "smallest value greater than" instead of `left` and `right`. I'm thinking of it as the thing—it's like a bracket; you got a gap and what's your immediate left and what's your immediate right. Now we know exactly where this belongs, and we know how to update both the linked list and the tree. Boink—update the linked list using `left` and `right`, and then update the tree using `cur->right`, and away we go, and we've got ourselves in that gap. We can insert to the left; we can insert to the right.

Now remember, remember, remember that if our key was 'J', we'd have found it, and then all we'd have done is updated the value. I, in my brain, does this a lot when I'm looking at this code: "But will I find it? And will I find the right one? What if it's already there?" Already there is the easy part.

Let's take a look at inserting 'A' = 17 and how this works. Remember the use cases: got to do the beginning, the end, left gap, right gap, empty list—and then pretty much we'll have it. 'A' = 17 is going to end up all the way down. We're going to compare it and we're going to turn left, left, left—I think there's a song and a dance about that. We remember `right` (which is the smallest number greater than), and it's not going to be—`right` is not going to stay 'H' = 42 because we're going to compare 'A' and 'D', and then we're going to go left again, and `right` is going to follow us, and then we're going to compare 'A' and 'B', and we're going to go left again, and `right` is going to follow us. Now the interesting thing is `left` is now `NULL`; we have found the place we're going to insert to the left of 'B', but we're also going to insert through the head because we know that `left` is `NULL`—which means that we just found the lowest thing in the current—something lower than anything in the linked list. We hook 'A' in before 'B' right after head, and then we hook it in to the left of the 'B' going with a larger than anything else that's in there.

We're going to end up with this at the end of the linked list: we're going to compare 'X' to 'H' and going to go right and remember `left` (the largest value less than)—for now we're going to look at 'K', we're going to go left again, and `left` is going to be updated to be 'K'—the largest value less than—then we're going to compare 'X' to 'M' and 'X' is still greater than 'M', so we're going to go right again, and `left` is going to be 'M' = 67. You'll note that the thing we detect here is `right == 0`, which means we have no value greater than 'X' in this list. We just say `X->next`—the `current->next` is `NULL`, and the `cur->next` points to the 'X' entry, and then we hook it in on the right side of the 'M' = 67, and then we are done.

If we're going to do a replacement—remember I told you this was the easy one. In my brain when I was writing this code, I'm like, "But what if it's already there? Calm down—that's the easy one." We're comparing 'F' to 'H'—it's to the left; we're going to keep track of `right` but we're not going to use them because we're going to find it, and then we have a match and then we just—see it and go like, "Oh, fine, 'F' is 16; we're done." Life is simple. If they're equal, we found it; we don't have to keep looking; we found it; we just change it. Think of how fast now—how fast this works when the key's already there: it's like nothing to allocate, no links to make; you just change the value and you're done.

It's important to test all of these cases, and I just went through every single one of the cases and showed you what they're supposed to look like. I will tell you that you will make mistakes. I will tell you that asking Google for help, as long as you read what they say, will inform you, but I doubt that Google's going to just give you the whole code of something that is as intricate as—I would say a simultaneous sorted linked list and a tree at the same time. Maybe it can do that because that's what you're really doing.

Up next, we are going to go back to the beginning and go back to Python for Everybody to wrap things up.

Well, it's been quite a journey. We have built in C a whole object-oriented pattern, reviewed all of object-oriented programming, implemented a number of different Python objects in C as a way to understand how C++ works, how Java works, how Python works—how they all work under the covers. We come to the end of this sort of walk through all these amazing data structures, and I hope you've had fun. One of the things I like to do at the end is I like to go back to the beginning.

Some of you have been with me from the very beginning—Python for Everybody may be the first programming class that you ever took. I want to now finish by reviewing the very first program that I ever showed you in Python for Everybody. It is from Chapter 1. I love this example, and this is counting the most common word in a file. It's in Python: we read a file name; we create a dictionary; we read all the lines; we split it—I think we don't do conversion to lowercase—but then we're going through all the words and we're going to set the counts to `counts.get(word, 0)`. Remember when you first saw that zero is the default; then we're going to add one, and that's the way when we see the first word, we sort of bootstrap whatever the word is that we're looking at. Then we have a max loop, so we're going to iterate with `items`: we're going to look for `word, count in items`, and we're going to do a simple max loop. Then when it's all done, we're going to print out the largest word and the count of the number of times that large word was shown.

Fast forward: now, you by now have built a tree map hopefully. Now what we're going to do is we are going to use your tree map code and we're going to implement this count. We're going to have a tree map—call the constructor for it—that's our dictionary. We're going to have the tree map entry that we're going to need to use to go through the iterator. We're going to have a tree map iterator we're going to create. Because we don't have strings, we're going to create a 100-item character array named `word`—and yes, it's dangerous, we're just not going to be too mean to our code and blow it up—but we could. Variables like `i` and `j`, `count`, `max_value`, and `char max_key`—that's all of our setup stuff. We're going to open the file name using `scanf`. Now we're in C, it's not Python anymore, but you can see the similarity. Then we're going to do an `fopen` of the file using read, and again you see the similarity. We're going to do a `fscanf` with a file pointer, and we're going to do a `%s` which gives us a word, and `word`—there is a pass-by-reference because it's an array. If we don't get an end-of-file, we're going to then write a `for` loop to go through `word` and call `tolower` (which is in `ctype.h`), and then we are going to carefully put a newline at the end of `word`. Then we're going to get the current count with `map_get`—ask for map (which is like `self`), `word` is the key, and zero is the default—and then we're going to do a `map_put` into the word position with `count + 1`. Then we're going to `fclose` it, and we're going to `dump` the map.

Then what we're going to do is write a max loop: `max_key = NULL`, `max_value = -1`—it's a count, so I guess we can assume that -1 works here because there's only positive integers in our dictionary. We ask for an iterator; we're going to create an infinite loop; we're going to ask for the next item from the iterator; if it's `NULL`, we're done; and if `max_key` is `NULL` or the `cur_value` is greater than or equal to `max_value`—the one we're looking at is greater than our current max—we retrieve, we return—we retain `max_key` and `max_value`. When we're done, we give back the iterator and we print out the `max_key` and the `max_value`, and then we delete the map.

That's the "miles to go before I sleep" in a long time, but the end is really the beginning. These are the most basic data structures; these are the classic data structures; these are the data structures from Chapter 6 of Kernighan and Ritchie; these are the data structures for 40-plus years that people have been learning about. Once you get good—and I hope you have taken the time to get really good at these data structures—what these are is they're like the omelet of cooking: they're easy and it seems like everyone knows how to do them, but until you know how to do the easy stuff, you can't understand the large fancy stuff in a recipe. You need foundational notions, and you can create something amazing if you have done all the work in this course and you've done it well.

Your journey can continue with many great cookbooks. The one I'm showing you now is what we called CLR—because of the authors; when I did it back in grad school, there was only three authors, not four authors—CLR. This is a thick book, a very thick book. What you're going to find is this is a very well-written book, and if you know everything in this course, you should be able to open this book up to Warshall's algorithm and write an implementation of Warshall's algorithm in C because you know how to allocate things; you know how to create structures with pointers in them; you know how to deallocate them. If you learned every lesson in this course, you can start—you could almost open anywhere—Alpha-beta pruning, all kinds of things—you just open it up, go four or five pages, look at how they describe the algorithm, and then implement. I'm not going to teach you every one of the algorithms in this book; what I've taught you is what an algorithm is and what the foundational pieces of all algorithms are.

I wish you luck, and I encourage you to keep going on your journey. Your journey is not ending—it's beginning.

Hello and welcome to the lecture in C Programming for Everybody that I call the epilogue. This lecture happened after the course was completely finished. I have a saying in my life that basically says: "When you think you are finished with a journey, often that's when you finally know where the journey actually begins." That applies in C Programming for Everybody because C Programming for Everybody for me was a 4½-year project—to create the book, create the autograders, create the lectures, get it up on Coursera, get it out on the internet, etc. I was just going through the class and at some point I ran into Chapter 6 of Kernighan and Ritchie, and I'm like, "What will some good examples to use? What are some good examples that I can use that will be relevant to the students who perhaps have taken Python for Everybody?" I'm like, "Well, why don't we just implement some Python classes?" We'll see how complex they get, and if they work out well, it talks about the concept of interfaces and implementations. I think it worked out really, really well.

As we were going through Chapter 6 of Kernighan and Ritchie, I built us a Python string class—you can go back and you can watch those other ones—as an extendable character array with some chunking where it would allocate some space and then fill that space up, and as that space filled up it would extend it. I made a list class and I used the linked list from Kernighan and Ritchie Chapter 6. If you recall, I made an extra little bonus section 6.5.1 where I talked about linked list explicitly because in the original Kernighan and Ritchie 1978 book (and I believe it's the same in the '84 book), I'm like, "I'm going to show you linked list first," and so I added this little piece to the Kernighan and Ritchie canon. I implemented the Python dictionary using the technique of Kernighan and Ritchie 6.6 pretty much straight on.

When I built the Python string class, you'll notice that there's a structure that has a length and an `alloc`, and the `alloc` is how many characters we allocated and the length is how many of those we've used, and we're putting automatically a zero byte at the end of it. As you add things together, eventually you get the length to be 9 with a zero byte and the `alloc` is 10, which means we can't add the letter 'd', and so we `realloc` to extend it and make it be 20, and then we have space to put both the letter 'd' and the end of string.

We built a Python list class. It was so natural to just make it be a linked list. Linked list has two structs: one is the linked list itself that has a head pointer and a tail pointer and a number of items that lets us give back `len` when we need to give `len` back; but then every node we're going to just have a list of character strings or character arrays, and so we have a pointer to a character array, and then we have a pointer to the `next`. When we sort of do our constructor, we allocate the object and then we set the head and the tail to `NULL` to indicate that the list is currently empty, and set the count to zero, and we're done. As we add things to the list, we have these pointers and we point to the head to the beginning of the list, the tail to the last item that we added, and we store using `malloc` the strings so that we get a pointer to a string that the list owns rather than the parameter which doesn't belong to us. Then we hook the `next` up, and there's a little tricky stuff: if the string is empty (which means head is `NULL`), then we just point head at the newly allocated node. If the tail's not `NULL`, we take the last thing and point it to the one we just made, and set tail to `new`. Then we allocate the string and then copy the text from the parameter into text, and then we store that as a pointer, and then we update our count. If we add another one, you have to kind of graph the new one in beyond the tail, so the tail instead of being `NULL` now points to the one we just created (the "fun"), and then we update tail to point to that, and then the `next` on that one is zero because that's our way of ending the list. If we're going to iterate through this list, we start at the head, look at the item, then we go to `next` and we look at that item, then go to `next` and look at that item, and go to `next` and it's `NULL`, and we're done. Again, we were able to build a quite competent Python list object from that.

As you might expect, when we switch to building the dictionary class, we just go into Section 6.6 and go in and make a hash table with buckets, and it's literally the hash-based bucket hashmap—probably the most common programming interview question. Perhaps it's less common now because everyone knows that it's a programming interview question. I just figured, of course the dictionary is going to be a set of buckets that are a set of pointers to lists. Recall that hashes are some function that takes the key and creates a large pseudo-random number—which means it's deterministic but it's widely distributed with the idea to limit collisions, so John Smith and Joe Smith hopefully will hash differently even though they're very close. The way we did this, again following Kernighan and Ritchie, is we use the key, compute a hash (which is a large integer generally), but then we modulo it based on the number of buckets. The buckets are in a sense four linked lists, and if we wanted to write this code in a way, we could have kind of used the list object and said, "Here, and be a little bit less repetitive," but we just implemented the whole thing. If you look, we start with a struct `krdict` which has a number of buckets, it has four heads and four tails and a count, and so it's just heads and tails of the way you do linked lists. If you look at the node, we're going to do key and value, and I'm going to make it be a string key and an integer value again to simplify. The `char *key` is a pointer to a key that we're going to save. If we look at the `new` operation, we allocate the actual dictionary object; we decide how many buckets we're going to have—the way I define `struct krdict`, it's just a four-element array—then we set them all to `NULL` so that we know that they're empty because it's important to know if the heads and tails of each of the linked lists are empty. This doesn't have any expansion mechanism, and so I just wanted to keep it really simple to show you the data structure, so I kind of punted on rehashing and expansion. Then we set the count to zero and we return it.

As we're inserting things, we use the hash to figure it out, and then we simply have four linked lists. If you were to compare the `krlist` code to the `krdict` code, you would see that a lot of it looks the same except we're starting with a head that has been chosen by a hash computation along with modulo based on the number of buckets.

As I finished all that up and I finished the class up, I wondered—I began to really wonder—I looked at it less from a C and K&R (Kernighan and Ritchie) perspective and more from a Python perspective, and I'm like, "Did I just inadvertently do exactly what Guido van Rossum did? Did Guido van Rossum read this book like most of us did in the '70s and '80s, and did he just say, 'You know what, I'm going to make a list object and it's going to be a linked list, and I'm going to make a hash object and it's going to be a set of buckets—linked lists and buckets like everybody would do?'" I decided I would ask Guido if I could come out to see him and talk to him about the influence that Kernighan and Ritchie Chapter 6 had on his design of Python. In particular, was my guess—because I didn't look at the Python code to do this; I was really teaching Kernighan and Ritchie Chapter 6.

Up next, we have the first of two interviews with Guido asking about how he built his structures and whether or not my structures that I had just guessed and assumed were even close. We started the interview with me handing him a copy of the Kernighan and Ritchie C book which was signed, and I left it with him, saying, "Skim through Chapter 6 and tell me how Chapter 6 affected how you built the original version of Python."

**Guido**: Where in the Python 0.01 did you start building the objects, and did the objects come first and then a syntax came, or did you build a syntax and then the objects?

**Guido**: I think in my head I had both. I was building a stripped-down version of ABC, and I had sort of—I was very familiar with how ABC implemented its data structures, and I had pretty well-developed ideas about how I would do it instead of the ABC way, both for the syntax and for the data structures. For the syntax, actually my main gripe about ABC was that it used uppercase letters for the keywords of the language. They had a reason for that, but I didn't think it was a good reason, and it just looked horrible to a Unix hacker like myself. So that's what I wanted to change for the syntax. But I knew that I wanted to do the indentation, and I had already participated in the parser for ABC, so I knew how to do that stuff. I had some of my own ideas, but I knew what I wanted. I literally actually started with a parser—the lexer and a parser were actually the first bits of the language that I wrote. But before I started, I knew I had very specific ideas on how the primitive data types would be implemented. I would use the same reference count mechanism that I knew well from ABC. I would implement integers in a similar way because I wanted—that would be an easy choice not to put in the object field. I sort of wanted everything to be an object; that was also a thing I approved of about ABC. I think I have to take it back about the arbitrary-precision integers: those came quickly, but I don't think that they came immediately. There was an integer type which was 32 bits; there was a separate `long` type which survived until the end of Python 2 which was arbitrary precision; and there was a `float` type. The numeric types were not all that different or interesting—not that different from ABC. But for the rest, I sort of had seen what ABC did, which was that everything was implemented as a tree, even strings. I did not like that because I wanted to interface with system calls and C libraries, and I said, "I want strings to be arbitrary length but I want them to be a linear buffer." Too bad if a long string requires allocating a large buffer at once; most strings aren't that long. I'll make sure that it works for any size, but I'll optimize for the short strings that are the bread and butter of so many programs I imagined would be written in Python.

**Dr. Chuck**: That is a brilliant choice, but not automatic or intuitive that that would be the right answer.

**Guido**: Having written a lot of C code and knowing that I wanted Python to be extensible with C—that was also one of the very early choices. I wanted to link back to code in a natural way, so the import system was part of that.

**Dr. Chuck**: When Python was a month old or maybe two months old, if you were appending to a string in a loop, was it basically extending reallocating and copying?

**Guido**: No, strings were always immutable. So yes, it was allocating—it was calculating the size of the result, allocating a new string object, and then copying the two originals into that. There is a string resize internal operation that is sort of intended to be only used when you're building up a string before you've shown it to anyone else. I needed that because I was envisioning an I/O system where you say, "Oh, I'm going to read a line and I don't know how long that line is going to be, or maybe I'm going to slurp an entire file into a single string and I don't know how long that file is." So I'm allocating a large enough buffer, I'm reading into that buffer, and then if it turns out that I allocated 1000 bytes but what I read was only 15 bytes, I reallocate to give the remaining 85 or whatever 900 bytes back.

**Dr. Chuck**: Talking about your thinking before you released the very first version of Python—meaning you didn't like—at some point you came back from vacation and you handed it to somebody at work. This is your thinking when there's only one person, before even the 0.01.

**Guido**: Yeah, yeah. I sort of wanted strings to be done that way, including like the little detail that if you have a string of say 10 bytes, you allocate 11 bytes and you put a null byte at the end just so that if you happen to want to pass that string to a C library function that expected zero-terminated strings, you wouldn't have to copy it. There might be a null byte in the middle, so things might still go wrong, but if you sort of knew or trusted that that wasn't the case, you wouldn't have to make a copy with one extra byte just to make sure that that null byte was there. The null byte is part of the data structure only, of course visible on the C side.

For lists, I had a similar idea. Lists in ABC were a tree structure that was sort of super efficient even if you grew a very large list from small ones, and I thought the tree structure was way too complicated. I said, "Okay, a list—just a list—is a mutable data structure." That was sort of a concept that didn't really exist in ABC; in ABC everything was immutable. I thought, "Pragmatically speaking, I prefer my larger data structures (meaning lists and dictionaries) to be mutable." The list implementation was always just a pointer or a buffer that could be reallocated. We call it list in Python; it really is an array that is just an array of pointers, and each pointer points to an object. We know how long that array is—that's in the object header—and so if there's no room, we reallocate it, and if we throw something away from the middle, then we shift everything over and we also reallocate. The only Improvement that happened to that data structure in the last—well, let's say 34 years—is that the original implementation did not have overallocation. I was relying on `realloc` doing some kind of chunking, so if you `realloc` something from 1000 bytes to 1400 bytes, I imagine internally `realloc` probably aligns everything in chunks of 16 bytes or more, and so it's not going to move that memory. Eventually that was shown to be either false or just inefficient, and `realloc` would do as well as you would have done it, but eventually it didn't. There are internally two sizes that are held in the list object header: one tells you what the length of the array is (the length of the list to the Python user), and the other tells you how much space there is in the array. The second is always larger than the first.

**Dr. Chuck**: I'm shocked that it wasn't the linked list. I'm shocked. Name list, but okay—yeah, I know, I get what you're doing. So talk through as you built the earliest dictionary structure—what's different between that?

**Guido**: In ABC, dictionaries were trees, and in the case of dictionaries, they were kept in sorted order by the key. The key was always some orderable object—well, I think in ABC everything was comparable, at least two things of the same type. Again, I thought that was too complex, and I had skimmed at least Knuth Volume 3, which explains the concept of hash tables, and I was familiar with hash tables in Perl where I think they're called hashes. I just sort of leafed through the table of contents of Knuth Volume 3 and I picked a hashing algorithm and a hash table organization that felt right. I chose open hashing instead of sort of having separate linked lists for buckets. The original hash algorithm for strings at least was something I don't know if I picked the hash function out of K&R also, but I probably did.

Between Python 3.7 and Python 3.8, dictionaries kept their order. What happened was—it was the revenge of ABC, meaning that the trees—the ABC keys were sorted, so if you have numeric keys 1, 12, and 500, they are ordered 1, 12, 500, or 1, 2, 3, whatever. If you insert 11, it gets inserted between 1 and 12. On the other hand, the newer Python dictionaries that preserve order—it is insertion order, so it is not sorted. Python dictionaries don't require that the key type is sortable; it only needs to be hashable, and you need to have an equality comparison—is this string equal to that string—but you never need to look at "is this string less than that string."

**Dr. Chuck**: What did you do to make it keep insertion order?

**Guido**: That was in a time when I had long relinquished—or delegated—development of most of the basic data types. I think we had a developer in Japan who for years had been improving the efficiency of the dictionary type. One of the problems of the original design with open hashing that I picked from K&R is that it's pretty space inefficient because if you have—let's see if I can reconstruct—for each key-value pair, you have to have a pointer to the key (let's be old-fashioned and say that's four bytes), a pointer to the value (another four bytes), and then the hash (another four bytes), so the hash table is an array of structs that are each 12 bytes long. For the hash table algorithm to work at all, you can't have the table be more than 2/3 full, so that means that if you have an array of 1000 entries, you can store at most 600-700 key-value pairs, and so you have 300-400 times 24 bytes wasted space. Our Japanese developer figured out a way to have separate tables where the hash table only contained one thing, and the actual key-value pairs and hashes were kept in a table that had no holes in it. They were basically like kind of growing, filling—remembering everything is remembering where things are laid out. He first stumbled upon—he refined the algorithm a few times having these separate arrays—and then he stumbled upon the property that it happens to preserve insertion order in the second table for sure. The table in which you jump around based on the hash value now just has an index into the other table, and so there is an additional space save because if your hash table has less than 256 elements, that array only needs to have one byte for the index. There's all kinds of cleverness there.

**Dr. Chuck**: It comes as a surprise to me that you don't do linked lists. I could have told you that 10 years ago that it doesn't do linked lists. I guess that has probably to do with your desire to interoperate with C—kind of percolates throughout that blocks of things that can be extended and then filled in seem to be better than generic linked lists.

**Guido**: What I didn't know at the time is that that's also a good architecture for modern hardware because you have better cache locality.

**Dr. Chuck**: I would have thought—which is not a concept that I think I even knew existed in '89, so I think I just avoided linked lists because I didn't like them for some other reason. That's cool.

**Dr. Chuck**: That's exactly—it's not exactly what I hope you say—I hope "list" over and over and over again because I just have assumed all my life that linked lists were the classic—linked lists and hashmaps and linked lists on top of hashmaps and linked lists, linked list, linked list—because computer science thinks about linked lists all the time.

**Guido**: There are plenty of pointers in Python, yeah, but sort of the classic linked list is not used much.

I hope you watch that interview carefully. One of the things that I do when I edit the interviews that I have with luminaries is that it's not uncommon that the questions that I ask them are not perfect questions, and then I—what I do at that point is I'm like, "Whoops, my assumptions were incorrect." One of the things I did in the editing of the interview that you just watched (and you'll see it in the interview the next one) is that I didn't cut out all of my confusion. The reason for that is I wanted you to see the moments where I had an assumption that turned out to be wrong, and then I'm kind of mentally scrambling to ask a good question, and I'm asking for clarifications. During that video, you can see me learning from Guido.

The summary of this is that Guido really didn't use the linked list much at all. He didn't use the linked list for the `list` object, and didn't use the linked list for the `string` object, and didn't use the linked list for the `dictionary` object—surprise, surprise, surprise. I was completely wrong. The Python 1.0 `list` and `dictionary` objects were extendable arrays of pointers and not linked lists at all. While Guido was an expert in K&R Chapter 6 (like most of us were), his much more recent work was in ABC and C++, and so he really wasn't looking at K&R for his data structure implementation. More importantly, he was looking at ABC for his data structure implementation, or more specifically he was looking at ABC and saying, "I don't like the way ABC did its data structure implementation," but he didn't then go back to Chapter 6 of Kernighan and Ritchie and say, "Well, I'll just do it this way"—which is again—I'm a computer scientist and my instinct is like, "Chapter 6 of Kernighan and Ritchie is just the ground truth; why wouldn't you do that?" I think he started with lists as simple extendable arrays, which makes a lot of sense because you're either linearly looking them up (which is not the fastest way) or you're looking them up by position like `[5]`—why not use an array? Once you talk to him and he walks you through it, you're like, "Oh yeah, I get it; I get it." But then the other thing is he didn't even use linked lists in dictionaries, and you can see me as I'm asking that question incredulously, saying, "Please tell me that you use linked lists and dictionaries and buckets like all the interview questions for the last 35 years." The answer is no.

He looked at an earlier document, and this was the truth of algorithms for all of us in the '70s, and that is Donald Knuth's volumes 1, 2, and 3. Here is Knuth Volume 3—the one that I scanned to get what's in there—Collision Resolution by Open Hashing. What he was doing was what good computer scientists of the day did, and that is read through this kind of a book and found inspiration for how to build a hashmap because he knew he wanted to do hashing. We did hashing in K&R Chapter 6, and he wanted to do hashing, but he did it a very different way, and it has to do with collision resolution and linear probing. There were no real linked lists in the core data structures. It turned out that—and we talk about this a little bit in the video—there are performance advantages to not using linked lists. The interesting thing is if you look at when Guido was actually building Python, we were all using computers that didn't depend heavily on cached memory architectures, meaning that the CPUs that we were using and the memory that we're using had a speed match much better, and that's because all of it was in refrigerator-size computers and things were just slow enough that the CPU was not that much faster than the memory. But when this CPU became a single-chip CPU in the late 1980s and early 1990s—when floating point fast floating point even ended up on a single very large, very hot chip—the memory could never keep up because what happened inside the chip (which is maybe 3/4 of an inch to an inch or more likely more like a half inch) was so fast inside the CPUs that the memory just couldn't keep up. They put caches inside the CPUs that could keep up with the CPUs, but linked lists caused this bouncing—bounce, bounce, bounce, bounce—bouncing through memory that would blow the cache. If you were to try to run a pure linked list-based operation with a 10,000-long list, it would perform terribly on a 1992-93-94 computer. But Guido wrote this thing in like '89 and '90, and so he wasn't thinking, "I got to make a cache-efficient data structure"—he's just like, "I like arrays," but they turn out to be really good for cache architectures. To some degree, if you were to go back and look at it and say, "Well, let's go back and add linked lists," you'd say, "No, because linked lists would have a really bad performance impact if we did them in a sense the way I did them when I was teaching you Chapter 6 of Kernighan and Ritchie." That's why you see the delight—I mean, I'm wrong when I'm talking to Guido; I'm wrong the whole time, but I'm learning, and I'm like, "Oh, that's so cool."

Let's do a little bit of a review. This sample code is available to you. Let's take a look at my re-implementation of a Python 1.0 list—not the Kernighan and Ritchie way, but the Guido way. What you find as you look at this code—and I'll get some code walkthroughs and you can look at those later—but if you really spend some time and compare the linked list implementation to the extendable array implementation, you'll realize it's simpler. For one thing, we only have one structure: it's the list. We have again how many allocated spaces are in the list—much like the string that we did; I did the string pretty close to how Guido did the string, but the list I got wrong. You have an allocation and a length (which is very much like the string that I did) and then an array of pointers. `char **items` says that's an array—the first star is an array, the second star is an array of what? It's a pointer to a pointer to characters—it's an array of pointers to characters. That's what that's saying. If you look at what we do, we allocate the thing; we set the `alloc` to zero (I mean `alloc` to 2) and the length is zero, and then we allocate a 2-item array of pointers. We know that length is zero, so we know that none of them are used. That's the data structure—in a sense, it's already simpler than a linked list. If you append the first, you got to see if you've got space to append. If you've got space to append, that's okay—you just allocate the new string, you copy the parameter into that string, and wherever the end is, `length` tells you where the end is—you put it in that position and add one to the length. At the end of the first one, you've got a half-full linked list—uh, half-full array—with a zeroth item pointing at the character array that you just saved. If you put the second one in, you do the same thing, and we don't have to do anything right now because the length is 2 and the `alloc` is 2—we've got a completely full array because our list has two items in it. But then the next time you come in, `self->length` is greater than or equal to `self->alloc`, so we're just going to extend it. I just added 2 entries for simplicity, and then I do a `realloc`. `realloc` does—for the things that were in it before we `realloc`—they get copied. If we get a new pointer back, sometimes you get the same pointer back with a little more space allowed at the end; sometimes you get a new pointer; you can't tell with `realloc`. Computer scientists like myself who were trained on linked lists really tried to avoid `realloc`, and maybe that was a good idea, and maybe that was because `realloc` wasn't such a great implementation. Guido and I talk a little bit about how `realloc` let Guido down as Python progressed and became more and more significant, so he tended to start doing his own memory management and not depending on `realloc` (which is a combination of the C runtime and potentially the operating system). The key to `realloc` is if you got two items in there, you might get a new pointer back, and that's why I've got to reassign it a new pointer back, but it'll copy the ones that are there. You're responsible for setting up the ones that are new. For us, because `length` is all we need, we don't even have to set like 2 and 3 to zero; we don't have to do that. We just now have 4 spaces, and we save the `malloc`, we `malloc` it again, and we copy the `save` thing in, and we put it in at the end. Now we have space, and then we add one to the length.

I have some code walkthroughs that goes into this more in more detail, but let's just take a quick look at the shapes of these two approaches. Again, I just assumed linked list, but I'll tell you that I apologize to you—I'm like, "Well, some of these `for` loops in linked lists are not the greatest thing, blah blah blah." If you just look, you can kind of see how the Python in the lower right that just has an array of pointers is simpler than the linked list on the left. Computer scientists have always like taking pride in the fact that we understand linked lists, but that doesn't mean that just because it's something we know how to use, it's the right thing in all situations. Guido chose to go elsewhere.

If we look at the code in the upper left, we're dynamically extending the pointers. There was no reallocation in my K&R list `append` because I didn't need to because it would always `malloc` a new node, so there's two `malloc`s in here: the Kernighan and Ritchie one you `malloc` the node and then you `malloc` the string, whereas in the Guido one you just `malloc` the string and every once in a while you `realloc` the items. The part of linked list that always gets me—and I just have to draw a picture every time I do it—is that part in the middle of the K&R list `append`: `if (self->head == NULL) self->head = new; if (self->tail != NULL) self->tail->next = new; self->tail = new;` I get it every time. But those don't roll off the tongue nearly as easily as saying `self->items[self->length] = saved; self->length++;`. For all of the years since 1972, we just use linked lists almost in some ways as a badge of honor, and Guido felt no real urge to do that, and inadvertently his approach to extendable arrays is great for caching and it's great for fast lookup because you can never look up a linked list by `[27]`, whereas if you do a Guido-style approach, `[27]` is a very cheap operation.

Up next, we're going to dive into what Guido did as he implemented the Python 1.0 dictionary.

Hello and welcome to a Code Walkthrough for C Programming for Everybody. The code we're walking through is some of the epilogue code where we're comparing kind of what I did in my Chapter 6 Kernighan and Ritchie stuff to what Guido tells us was the Python 1.0, and then later the Python 3.7 approach to dictionaries, lists, and strings. What I'm going to go through right in this one is the string. Let's take a look at that code—this is basically the code that is the string code. The pattern that I'm using here is a chunked array of characters, and so like if you look at it, the string has some data, but what we're adding for this particular one was something that Guido was very obsessed with in the early Python version (again from ABC), and the idea is that we use this thing called reference counting. It means that if you sort of assign something, you don't always have to copy all the data; you can kind of copy a pointer instead. But then you have to be careful with the reference count because the `del` operation has to know when the reference count goes to zero. This pretty much looks like the code that I wrote sort of based on the K&R book to implement it with some reference counting.

The easiest thing to do is look at the `main` code here. We create a new string, we `dump` it, we add an 'H' character, we `dump` it, we add "lo world" as a string and we `dump` it, and then we're going to set it to a new value. But here's the new part right here: we're going to create this assignment. We have a variable called `x` which is a pointer to a `pystr`, and we have a variable called `y` which is also a pointer to a `pystr`. What this is is this is `pystr_assign` and we're passing in a pointer. What's going to happen here is this is like going to increment the reference count—you're going to see this—it's going to increment the reference count because now we're going to have two variables `x` and `y` that are literally pointing to the same string.

Let's even run this code. I've got it run here. What we see in that last bit when we make a—all the top bit here is all on the string `x`, but the interesting part here is where we say "string x equals a completely new string" and we're pointing out the location in memory that that is, and then after the assignment statement we see "string y equals a completely new string" and it's at the same location, but what we've done is we have incremented the reference count. Then if you look at the main code, we `del x` which was the original one—`pystr_del(x)`—and all we do is we decrement the reference count but we don't actually deallocate the data, and then we still have the string `y`. We shouldn't have the string `x`, but then what happens when we delete `y` at the very end here—`pystr_del(y)`—then it actually frees the data. The idea is we can copy a reference without copying all the data: have `x` pointing to it, `y` pointing to it with a reference count of two, and then we can free either `x` or `y`—that'll instead of throwing away the data, it will decrement the reference count.

Let's sort of take a bit of a look. Most of this is the same as what we covered. If we look at the constructor—`pystr_new`—we allocate a buffer, we allocate the object, and then we allocate 10 bytes, and we tell it that it's 10 long, and we put a newline—an end-of-string—in there, and we set the reference count to 1. As soon as we create it, we assume that this `new` is going to be assigned into a variable, and then we make the reference count be 1.

If you look at `len` and the `dump` and the `str`, you look at the `append`, we see the `append` is pretty much a clone of what I did where you know if we don't have enough space, we allocate another block of 10—this Guido calls "chunking" in the video—and then we reallocate it and then we've got 10 more, and so we can stick our character in to the end of it and add one to it, and then we null-terminate the string. That code is identical to what I did in the Kernighan and Ritchie book.

Let's look at the `assign` code. This is the interesting thing where `pystr_assign`—we have one pointer and we're going to return this pointer, so we have two variables pointing to the same block of dynamically allocated memory. When we're doing this assignment statement in effect `y = x` inside the object, we don't need to worry too much about `y` or `x`, but we do need to know that we are now referenced two places. Every time we reference at a second or third reference, we just add one to the reference count: `self->refs++` and then we return it. If we look at the code in the main program where we're saying `struct pystr *y = pystr_assign(x);`—we could have said `y = x` but we wanted to record the fact that we've added a reference so that we know that that has reference count of two, so we don't inadvertently free the wrong thing.

The only other place that this gets interesting is in the `del` method. What's cool about this and this is where reference counts—we in our main code we just delete `y` with `_del` method, we delete `x`—we can do all that stuff, and it's inside the object where these reference counts are being resolved. What's cool about this is we're saying, "Okay, we're going to `del x` which was the original thing that we assigned it into, and if the reference count is greater than 1, we don't actually free any data; we just decrement the reference count and we're done." That's where we see in the output we see "decrementing reference" and you see all these addresses are the same—`0x60...91c0`—and so they're being decremented. The first `free` decrements it and that goes from 2 to 1 in this case because the `_assign` incremented it and then the `_del` decremented it. But then when we get the ref count to 1, that means we're in effect freeing the last reference, so it prints out "freeing reference"—we're actually freeing the data. That's where we do the `free(self->data)` and then we `free(self)` to get rid of it, which is the code we did before.

The real essence of this code is the obsession with reference counting, and that has to do with the fact that you want to be able to point multiple places to the same string without wasting extra memory just to make a bunch of copies for no real purpose. When you're kind of making a copy that points to the original, then you have to increment the reference count and decrement it. In the rest of these sample codes, I will not add reference counting to it because we're just going to look at the underlying data structures, but it's really important to understand that reference counting was essential to the ABC implementation and Guido's C++ implementation and Python 1.0 implementation—it was all about reference counting to save very scarce memory so that you could point to the same string many times, and the reference counts could get very high, especially strings that were constants. Reference counting is important, and this is just—you can take a look at this code and compare it to the K&R code that I built. Reference counting is an important part of Python.

Welcome to another Code Walkthrough for C Programming for Everybody. In this code walkthrough, we are going to compare how Guido implemented `list` in the earliest versions of Python versus how I implemented `list` while teaching Chapter 6 of Kernighan and Ritchie. This was, if you watch the video of my interview with Guido van Rossum, this was my greatest revelation—like "What?" The big revelation is that Python's `list` object in Python 0.01 was an array of pointers. If we look at the Kernighan and Ritchie `list` item, this was a linked list—I did a linked list—and so the actual KR list struct has a pointer to the head and the tail of its linked list and a count. This is classic linked list, and to some degree while I was teaching this in Kernighan and Ritchie Chapter 6, I was really teaching you linked lists and using the Python `list` abstraction to teach it. We have two data structures: we have this node which just has a pointer to a text saved and a pointer to the next one—this is classic linked list. I'm not going to go through that again; just go back and watch the Chapter 6 stuff and I talk about linked lists all the time. But that's not how Python did it or does it, and it's not clear to me exactly why—but he I think he was just trying to build the simplest possible data structure. We'll look at some code and you'll see that there is a certain simplicity. Already in the just the struct definition, we see the `struct pylist`—there's only one of them. If it's a linked list, you have sort of a struct for the node and a struct for the list itself. The constructor `pylist_new`—well, we're just going to `malloc` the object and then we're going to say, "Okay, let's allocate—let's allocate two—a character array of pointers to characters." If we look at the `struct pylist` and we see `char **items`, that is syntax for an array of pointers. Each pointer is either 32 bits in the old days or 64 bits in the modern days, so that's an array. What I'm doing in this `p->items = malloc(p->alloc * sizeof(char *))` means I'm allocating two elements that are pointers—which means 2 * 64 bits in the modern world—and noting that I have two in there, and `length` (which is the Python view of the number of items) is zero. We've got space for two and we have zero, and that's an array that we know `alloc` tells us how long the array is and `length` tells us how much of the array we've used.

Just to go back—I'll try not to compare and contrast too much—but just think about the complexity of linked lists the way I did them in Kernighan and Ritchie Chapter 6: you have this thing called `head`, you have this thing called `tail` which is `NULL`, and `count` is zero. For those of us who know linked lists, this is obvious—it's what you do—but an array is simpler than a linked list. That's what we've got when we're done with our constructor: we've got an array of two pointers—two characters—allocated two and length one. Let's take a look at the main code. The key to this main code is that in a sense here's the Kernighan and Ritchie main code, because this is like an interface and an abstraction; the main code should be pretty much the same, and the main code pretty much is the same. We create a linked list, we append some stuff to it, we print the list, we check the length, we look something up, and then we delete it. We do both things because below the abstraction—below the interface—both of these implementations (both the KR list and the P1 list) are supposed to provide to us the same abstraction: we can `append`, we can `print`, we can check the length, we can check the index, and we can `delete` it. It does not matter what the implementation is. That's more the builders of the Python runtime get to decide how to do this because we've got a contract with them—again, an interface.

Let's just take a look at the code. We're going to add "hello world" to our list and print it, then we're going to add "catchphrase" and print it, then we're going to add "Brian" and print it, and then we're going to say how big is it, and then we're going to ask "where is Brian in there" and "where is Bob in there," and then we're going to delete it. If you look at the run, you see the list starts out as "hello world" and the list is "hello world", "catchphrase", and we'll see what is extending because we started with two slots in our array and for the first two you didn't have to get bigger, but then we're like, "Oh wow, we're running out of space, so we got to like extend this array." We'll show that code in a bit. We end up with three things in the list—again, that's not our job as the caller—three things in the list, and "Brian" is in position 2 (0,1,2—"hello world" is zero, "catchphrase" is one, "Brian" is two), and "Bob" is not there, so we get back -1. Pretty stuff.

Let's take a look at the `append` code because this is where the fun happens. Here's the `append` code. Let's go back to how I taught you `append`—you know, a month or so ago—and so again you got this lecture with pictures of all this. If you're appending, if it's empty, `self->head = new`; if `self->tail` is not equal to `NULL`, then `self->tail->next = new`; and then `self->tail = new`—that's just like you got to draw the picture and add the little arrows and away you go. Then you allocate `save` the string itself.

But now we look at the `pylist` and we have to extend it if necessary. If `self->length` is greater than or equal to `self->alloc`—we allocated 2 in the constructor, and then if the length is 2, we don't have enough space because our next one would be `[2]` and you can't have `[2]` in a 2-long array. All we're going to do then is we're going to have chunking—Guido mentioned chunking in the video—we're going to chunk it to add 10, and so we're going to basically extend from 2 to 10, so we're going to add 10; we're going to increase the `alloc` size; and then we're going to call `realloc`. `realloc` is going to take the array of `items` and say "however big that was, free it, move it, extend it depending on what `realloc` is—how `realloc` is working"—and we're going to say, "Okay, we want to have 12 of these things now." That becomes our new `items`. `realloc` will also—there's two things in it and we extended to 12—`realloc` will copy the first two things so we don't have to do any copying because `realloc` copies the first two things because it knows that `items` is too long, and so it copies the first two things and then gives us 10 more—so there's no copy code here. Guido really liked `realloc`, and a lot of C programmers don't like `realloc`. He did—he's like, "Look, `realloc` says it's going to do this and I want to do this, so `realloc`, do your job." I think back to my own time as a software developer, I just felt because again we were taught linked list, linked list, linked list—I just didn't think about `realloc` as a useful thing, and Guido clearly felt like `realloc` is the answer and it lets him have this simple array mentality. You just reallocate and say, "Look, here's an array of 2; I want it to be 12; help me," and we're done. That's really simple code—I think very easy to understand.

Then we make a `save` string and then we just add at the end of the array: `self->items[self->length] = save` (which in this case is `[2]`), and then we add one to the length. This code is really simple. If you were doing debug `printf`, you don't really need any addresses because if you recall when I'm printing in all my linked list stuff so that you can debug it and redraw your lines and figure everything out, I'm printing addresses out all the time. But no, this is just a position—so this is the zero, the one, and now the two in this case. That's where you see when it says "extending from 2 to 12" that's as a side effect of adding the third item to a list that was pre-allocated with two slots. That's it.

Let's take a look at the `print` code for both of them. This is KR list `print`; let's take a look at the `print` code in Guido van Rossum's version. The key to this is the `for` loop in `pylist_print`: `for (i = 0; i < self->length; i++)`—that is like really basic Chapter 4, Chapter 5 stuff in Kernighan and Ritchie. It's just an array, so you write a simple incremented `for` loop; it's fast, cache-efficient, beautifully simple. In this `print`, this is obvious. Now when I showed you this same thing in Kernighan and Ritchie Chapter 6, I was—this `for` in KR list `print` says `for (cur = self->head; cur != NULL; cur = cur->next)`—and I apologize for this line, and I'm like, "You will eventually write this because it's an idiom; you will write this quite naturally and it'll make a lot of sense to you." But in Python 1, we didn't do that—it was an array, and the only place that we have to worry about its dynamic nature is in the `append` (where we reallocate it). Everything else is a simple `for` loop. Even the `del` command here—the `del` basically says, "Let's free all those little items—let's free those character strings with a `for` loop: `for (i = 0; i < self->length; i++)`"—again, a beginning C programmer can understand this code. If we look at the C code in KR list `del`, we just see a `while` loop and remember you had to—you had to do these in a certain order, and so the whole `free` and I talked about all this stuff—the fact that you got to do it in certain order—well, this is pretty simple. It frees each of the items: `for (i = 0; i < self->length; i++) free(self->items[i]);` then you free the array that's got those pointers (which are now valid because we got rid of them), and then you free the object itself. To some degree, one can appreciate the simplicity of what Guido did in this by going with arrays. The key thing that misled me—or that Guido just took a different approach—it really came down to `realloc`. He believed in it; I was trained to not think about `realloc` as Plan A, and so I thought linked lists were Plan A because then you don't have to do so many `realloc`s. Guido's like, "I want an array, and `realloc` says it's going to do this for me," and away we go.

I encourage you to take a look at `pylist` and KR list and put them in two windows next to each other and sort of compare and contrast. What I really want you to do as you're comparing and contrasting is I want you to think about the complexity of writing, debugging, and then later the complexity of understanding, and how much knowledge a programmer has to understand to be able to make sense of these two bits of code. For those of us computer scientists for whom linked lists are very natural, we just write this stuff—I can write it pretty fast—but that doesn't mean that it's the easiest to learn. Away we go.

I hope you found this comparison interesting. Cheers.

So now I want to talk to you about the Python 1.0 dictionary as built by Guido back in 1989-1991. This sample code is available under `slc/code` and it's the epilogue code and it's `p1dict.c`. The key thing is that instead of reading the C programming book and K&R Chapter 6, Guido van Rossum was reading page 518 of a much earlier document which is more about pure data structures and algorithms. This was kind of like our Bible on how to write good, fast code, and this was our Bible on how to write sophisticated algorithms. Guido found this and he decided he didn't want to make linked lists, and that's partly because of his experience in ABC. This is open hashing using an array—this is an array-based hash. In the bucket styles, it's an array of hash—linked lists—and this is an array that actually everything is stored in the array rather than a pointer to things that are outside the array. The key in open addressing is how you probe and find open slots when your initial hash leads to a collision. Hashes we try to make hashes not collide, but they can collide, and this is basically using a circular iteration. It actually if you look at there at L3, it's subtracting 1 and if it's less than zero, set `i = i + m`; go back to step L2. It's probably just easier to show you a picture of what's going on.

Let's imagine that we've got an array of 8 key-value pairs, and this is literally an array. In our case, these will become pointers—key pointer, value pointer—but Knuth is not thinking about that; as far as Knuth is concerned, everything is just a variable. It's an array of key-value pairs. The key thing to the hash is the same hash computation and the same modulo operation that looks at the number of buckets, but when it picks a slot in the array, that slot is just where we hope to store it. But if that's already occupied, we got to find another place, and we presuppose that there's always space (we'll talk about how that ends up getting solved later with rehashing). The key is we got to figure out where we want to put it assuming that there's space, and the linear probing algorithm is you start going backwards, so you go from 3 to 2—is that available? Great, use it. If 2 is not available, go to 1, go to 0. If you get to 0, you got to go all the way to the end. This is kind of a circular list; eventually it's going to visit all 8 entries, but it's going to start at whatever entry the hash indicated it's supposed to start. The whole purpose of the hash is to get to the entry that has the key and value in question more rapidly, or to know that it's not there. The way you know that it's not there is you run this loop, and when you find a key and value of zero (which means it's empty), then you know that it's not there and you also know where you're supposed to put it.

If we look at the data structures that I wrote to implement this Python 1.0 dictionary, we have a `dnode` which is just a pointer to a key and a pointer to a value because we're going to do string key-value pairs to simplify this. The dictionary itself has the size of the array (`alloc`, which we've been using all along), `count` or `length` (I switch back and forth in some of this code), and then an array of `dnode`s. Remember that that's a struct. If we look at the constructor, we allocate the dictionary, we set its length (the number of things in it) to zero, and we set the `alloc` (the size of the space we can store things) to two, and then we allocate our two-item array of `struct dnode`s. Then we have to mark them—we can't just assume there's zeros when we get it back from `malloc`; some `malloc`s give us zeros, some `malloc`s don't—but in this case we need to no matter what ensure that we have them marked as `NULL` because our `NULL` is an indication of emptiness. So later when we're looking around, we can find which areas are empty.

If we take a look at the `put`, the hash tells us where to look, and we put this all in `p1dict_find`, which does the hash computation and does the modulo of the number of items and gives us back a pointer to the `dnode` in question. This pointer is either where that key belongs and already exists, or it's where that key belongs and it's empty. If we found an empty slot, we don't have to allocate the `dnode` because it's already the array; we just have to set up the `key` with a `malloc` and a copy, set up the `value` with a `malloc` and a copy, and then record the fact that we now have one key-value pair in our array. We're going to use this not only to return like `len`, but also to know when we filled it up because when `len` gets to be the size of `alloc`, it's full. We'll talk more about that in a second.

That's what it looks like after we've inserted one key-value pair. Now let's say we're getting a `put` request for a key that's already in there—we're going to say 'Z' equals 'W' instead of "catchphrase." We run `p1dict_find` and it comes back and it says, "Here's your thing," but the difference is you look in the key—the one it's pointing to—the one it gave us back—the one it found—already has a key. You might think that's bad news; no, it's great news. It means 'Z' already has a slot, and then all we have to do is update the value because dictionaries function like assignment statements: if you have 'Z' that has "catchphrase" and then we get 'Z' equals 'W', you're just supposed to store 'W' and then throw "catchphrase" away. You see it do that: it frees the old value which was "catchphrase" and then `malloc`s the new one and then `strcpy`s it in. At the end of this one, we still have a length of 1 and 'Z' maps to 'W' in our hashmap.

Now let's add another `put`—let's say 'Y' equals 'B'. We're going to do `p1dict_find` and it's going to hash the value 'Y'; it's going to give us back position 1. Now that could be because it hashed to position 0 and linear probing found its way to position 1, or maybe it hashed to position 1—it just doesn't matter. `p1dict_find` says, "Look, this is the best possible place to store 'Y' in this particular array." Now at the end of that, we will have 'Z' and 'Y', and we have an `alloc` of 2 and a length of 2. But now let's say we want to insert 'C'. The problem is that we're full, which means that `p1dict_find` is not going to find one—whatever it hashes to, it's going to look through all the rest of them, but there's no space—there's no space in the array. What we have to do is if it's not there and we're out of space, we have to expand items—that is the code what we call rehashing. Let's take a look at the rehashing code; we'll look at this in some detail.

At the high level, we store the size and the array of items in `old_alloc` and `old_items` respectively. Then we double the size (that's just how we do it), and then we allocate a brand new array of `dnode`s—in this case four `dnode`s get allocated—and that's in `items`. Then we do some code that pretty much looks like it came from the constructor: we're going to take those four nodes—four `dnode`s—and we're going to set their key and value to `NULL` because at this point we're kind of like halfway through reorganizing this thing. Our old items are available to us, but new items are empty. That means that we can use `find` and do inserting into the new one, and that's what we're going to do before we throw `old_alloc` away. We're just going to write a simple `for` loop to go through them. Now we got to check to see if `old_items[i]` is `NULL`; when we're done with this, we're not just going to wait till it's 100% full—we're going to actually reallocate when it's 70% full. If `old_items[i].key == NULL`, that means it's empty; we don't have to reinsert it—that's all we know is we don't have to reinsert it. But if we find one, then we go and ask the `p1dict_find` where to put it, and in this case we're only going to always get a new slot because keys are unique, which means we can go through all the old item keys and never hit the same one twice, and there will always be space because we just allocated a thing that's twice as big as the thing it's coming from—there was 2 and we've allocated it to 4—we will always find a place to put it because the keys are unique. Think about it for just a minute. Then we just say `key =` and `value =`—copy them—we don't have to reallocate them or anything; they're just pointers to the `save` strings that are key and value, and then the only thing we throw away is `old_items`. It's kind of pretty.

The last thing where we say `old = p1dict_find(self, key)`—we used `old` before to figure out that, "Oh wait a sec, we need to make some more space"—so we have to then find where the incoming key (because we're in the middle of an insert right now) so we have to know in the new items where that belongs, and that's why we say that.

If we take a look at the moment where we're inserting the 'C' key, we've got—we're full up; we've got 2 allocated—and we're looking, we're saying, "Where should I put 'C'?" and the answer is you can't. Now we drop in to the reallocation code. The first thing the reallocation code does is make a copy of `old_items` and `old_alloc`. There's the two items 'Z' and 'Y'. Then what we do is we double the size and make an empty array of 4 `dnode`s and set their key and value to `NULL`. We kind of have the old array and the new array sitting around right now. Then what we do is we start looping through the old array and we see 'Z' = 'W'; so we just run a simple hash calculation and say, "Where does 'Z' belong in the new `items`?" and then we put it in there. Now we don't have to deallocate or reallocate the actual 'Z' or the actual 'W'; we just have to change the pointers. Now you'll notice at this moment we've got a pointer in the top one and the bottom one that's pointing to the same allocated memory—that's a reference count problem—but we're going to throw `old_items` away in just a bit. We loop through that, so we find the 'Z' and we put the 'Z' in the right spot. Remember, we're still in the middle of trying to insert 'C'—we've kind of temporarily paused and cleaned—we're cleaning up our hashmap to give us space to insert. Then we go through the loop again and now we find that the 'Y' belongs in position 3—'Y' = 'B' goes into position 3—and now we're at the point where what we have done—we're still again trying to insert 'C' but we have to first make space. Now we're kind of done with `old_items`; we've got pointers in the new items that point to the key-value pairs, and we can actually just throw that away. Not only when we throw that away it not only throws away the array itself, but it really kind of resolves our problem that we had two pointers pointing to the same thing, which leads us to like memory leaks potential. But now we've cleaned our mess up; we've freed the `old_items`. We're still in the middle of inserting 'C', and this is one of the downsides to hashing—this cleanup phase can take a little while. I just moved everything around, so it looks like what we had before. Now that we've got this thing rehashed and we've got our 'Z' = 'W' and 'Y' = 'B' in an array that is 4 long rather than 2 long, we are ready to continue with the insertion of 'C'. We say, "Okay, where does 'C' belong?" We run the hash again with the `p1dict_find` of the 'C' key, and it says that belongs in 2. Again, it might be in 2 because it's empty; it might be in 2 because something was not empty and we did collision resolution—but it doesn't matter. When it comes back from `find`, remember it's bigger, so there's always going to be space, so we don't have to worry too much about there not being space. But now we got an empty slot and we can put that value in and put the key in and update it so that there are 3 items—the length becomes 3. That's how they did it—how Guido did it in Python 1.0.

But up next, we're going to talk with Guido—we already talked with Guido about how things changed between Python 3.6 and Python 3.7. The same implementation was like Python 0.1 through Python 3.6 roughly—this same shape I just covered—but things changed in Python 3.7.

Welcome to another code walkthrough for C Programming for Everybody. This is another in our epilogue code where we're comparing and contrasting the way I taught dictionaries, lists, and strings in the Kernighan and Ritchie Chapter 6 with how Guido van Rossum actually implemented dictionaries, lists, and strings. We're going to look at dictionaries here. I've got two tabs open in my text editor: I've got one that's `p1dict.c` which is the Python 1 implementation (my approximation of Guido's approach and my simplification of Guido's approach), and then I have the K&R dict—the version that I wrote kind of cleaned up and adapted for this—the version that I wrote as we covered it in Kernighan and Ritchie Chapter 6.

If we look at the very allocation—I mean the structures at the top—we have a `dnode` (a dictionary node), and in the dictionary node in my implementation, it's got a `next` pointer, and so it's got a key and a value. We're going to have string keys and integer values just to keep our `malloc`s down. But the difference between the dictionary node in my code is that every one is going to be part of a linked list because if you recall in my code in Kernighan and Ritchie as it's described, it is an array of linked lists. In this case, I just have 4 heads and 4 tails that point to the head of a linked list, and that means that every `dnode` has got to be the beginning, middle, or end of a linked list, and so it's got to have a `next` in them.

Let's go compare and contrast that with how Guido did it. Guido still has a `dnode` because now we're in dictionaries, and so you need a key and a value. I made the value be integers just to simplify it, but I'm going to make the keys be—the value be strings in my Python code—to be a little closer to what Guido did. But then the change happens when we start allocating the actual dictionary object itself. If we look at what I allocated, I have a number of buckets and I have a count for my `struct krdict`, but then I have an array of 4 heads, an array of 4 tails—which is basically a way to make 4 linked lists that I will select among the linked lists based on the hash function. But that's not what Guido did in `p1dict`. We got an `alloc` and a `length`, but then we also just have an array (seriously, an array) of pointers to `dnode`s that we'll call `items`. The fun thing is if you look at this—let me go ahead and show you—it's a little bit different. If I look the P1 list and I compare and contrast, a P1 list has an `alloc`, a `length`, and a pointer to it—an array of pointers to strings. In my P1 dictionary, it's an array of pointers to key-value pairs, but the `alloc`, `length`, and then an array of pointers to something is a very similar approach. You'll see when we get to the Python 3 stuff that there's almost a duality in Guido's mind between the dictionary and the list—the dictionary is like just a slightly improved list having to do with indexing. Again, it was a surprise to me, but the similarity again—when we get to Python 3.7 version of the dictionary—is going to be like, "Oh, I see what you're going on." But just for now, remember the approximate duality between dictionary and lists in Python 1.0.

Again, we have our linked list nodes that have a pointer to a key, pointer to a value—that'll be a dynamically allocated pointer to a dynamically allocated saved string—and then we have a dictionary which is then a one-dimensional array of pointers to those `dnode`s. The key thing here is we need to know which entries in this array of `dnode`s are empty and available and which ones are used. The constructor is a little more complex. If we look at `p1dict_new`—of course we allocate the kind of object itself—we set the `length` because there's nothing in it, and we're going to allocate 2 slots (just like we did in the P1 list) that forces us to reallocate so that we don't have to write too big of a code to cause reallocation and we can debug our reallocation. Then we basically create an array of `dnode`s: `2 * sizeof(struct dnode)`—and the size of `struct dnode` is 2 64-bit pointers. What we're going to do is we're going to mark them as empty—we need to know that these items are empty—and so we're going to set the key (which is a pointer) and the value for each of them to `NULL`. You've created a 2-long array of `dnode`s with keys and values of `NULL`. We need to remember which ones are empty and are not.

Let's look at the main code. That's the constructor, that's the data, that's the data structures and the constructor. What we're going to do is—oh man, I didn't think I deleted that line—let's delete this line because we're printing it; we've added some stuff in the `print` that makes it a little simpler. Let's hope it still runs—that would be cool. Let's run it—keep might change the code—yay, it works. Okay, it's simpler—I like simple. We create a dictionary calling `p1dict_new`, we `print` it—it's going to be empty. Then we `put` under the key 'Z' the string "catchphrase" and `print` it. Then we `put` 'Z' = 'W' (that should be a replacement) and we `print` it. Then we put "Sakai" = 'B', "Sally" = 'C', "A" = 'D', and then we say how many things do we have in there, and then we do a `get` like a `get` in a Python dictionary—we're looking for the key 'Z' and we looking for the key 'X' (well the key 'X' isn't going to be in there), and then we `delete` it.

Let's go ahead and run this code which we just did. What this `print` does—I've added some stuff to it—so you see the first `print` is just curly brace open, curly brace close—empty—and it's also printing out the `length` and `alloc`. Basically what it's saying is there is a length of 0 and we have 2 spaces allocated. Then what we do is we put 'Z' in, and that 'Z' ends up in `Z = "catchphrase"` and that ends up in position 0 in the array, and then we have a length of 2—a length of 1 because we've got one thing in there, an `alloc` of 2. Then if you recall, we replace 'Z' = 'W'. Now because 'Z' hashes to the same spot—we'll talk about how that happens in a second—that hashes to position 0 in the array, and then it just replaces it, and so it just replaced the value in that case, and so we still have only one item in there and an allocation of 2.

Then what we're doing is we're inserting a new—"Sakai" = 'B'. I should probably put some more `printf` statements in there. Let's do that—let's do the `_put` and let's put a `printf` statement in here: `printf("insert %s = %s\n", key, value);`—it'll be easy for us to debug this. Okay, so we insert 'Z' = "catchphrase" that goes in hashed slot 0; we have 1 item and a length of 2. We insert 'Z' = 'W'—well, actually I want to call that `put` because it's not `insert`—so then we `put` 'Z' = 'W', and then it uses the hashing and the lookup and all that stuff to find that that's in position 0, and so we simply replace the value. We didn't extend it at all. Now it's trying to `put` "Sakai" = 'B' in there, and with the hashing of "Sakai" finds its way to position 1 in our 2-item array, and when we're done we've got our 2-item array—it happens to be insert order but that doesn't necessarily mean because it's just my hash function is terrible. Then we have 2 items in and 2 items allocated. Now we're trying to insert "Sally" = 'C', and now the hashing algorithm (which I'll show you in a bit) looks through and says, "Wait a sec, there's no space here." Usually the hashing algorithm says if it's above 60% full, then we declare it no space. So we're going to do what's called rehashing. We reallocate and then we readd the thing, so we're making the space—it doubles it in size. When it's all said and done, "Sakai" ends up in position 1, 'Z' ends up in position 2, and "Sally" ends up in position 3. We have 3 items in a 4-long array.

Now here's an interesting thing: you will see here when we go through the rehashing, 'Z' in the 2-long array was in position 0, but in the 4-long array, 'Z' is in position 2 because this is rehashing. What happens is whatever the hash value for 'Z' was modulo 2 is 0, but modulo 4 is 2. The positions don't change—it wasn't going to end up in position 1—but modulo 2 and modulo 4 are multiples of each other, but you'll see in this case here, "Sakai", 'Z', "Sally"—the position of 'Z' moved. If you're writing an iterator that's going through this and you just inserted one and it reallocated, that's why Python 1 dictionaries—and literally any hash-based dictionary that's truly using hash—we'll see how it worked in Python 3 in a second—but when we reallocate, things get shuffled around, so the order is different.

We made space for "Sally" and then we put 'A' = 'D' in. Now the thing we're triggering is if it's greater than 60% full. When you have 1 and you got 2, that's 50% full, and that's why the "Sakai" = 'B' did not trigger a reallocation. But if we have 3 items in 4 slots, that's above 60%, and so we're going to reallocate. Even though we could have snuck it in that last spot, that's not good for hashing, so we're going to say, "You know what, it's time to make this bigger again." So 'A' = 'D'—we're going to make space for 'A' and then we're going to double the size of the array to be 8, and let's see we got "Sakai" = 'B' in position 1, 'Z' = 'W' in position 2, "Sally" = 'C' in position 3, and 'A' = 'D' in position 4, and we're half full at this point, so we're done. Now we have a length of 4, and we say, "Hey, let's look up 'Z'"—and yes, we get 'W'—and let's look up 'X'—and the answer is there is no 'X'. Our code is working doing our little unit test—our little unit test is kind of doing dictionary things.

Let's take a look at `put`—okay, let's take a look at `print` because `print`'s easier. Let's take a look at `print` because `print` teaches us a little bit about the data structure. In `p1dict_print`, the whole little `first = 1`—that's just there so that we put the comma out—but the nice thing is it's a `for` loop: `for (i = 0; i < self->alloc; i++)`. Now if we look at the P1 list, let's go look at P1 list—the P1 list array—it's `for (i = 0; i < self->length; i++)`, and that's because in the list we just append in the beginning of the array—`[0]`, `[1]`, `[2]`, `[3]`—that's how this works. But because we're using hashing, our array is like sparse—that it starts out empty and we start using slots but don't use every slot in order, so we got to go through all the slots to iterate through a dictionary array. If `self->items[i].key == NULL`, `continue`—which means skip empty slots. This array could have 100 things in it and if we only put one in, where the thing is inserted (which we're going to see in a second with insert) is dependent on the hash function because we're not just inserting them linearly—we're inserting them based on hash function using open hashing—and so we have to skip the empty items. But after that, it's okay; we just print them. We're iterating through this array of pointers, skipping empty entries, and printing out the entries that exist every time we're doing a `_print`, and so we're seeing them in the order that they got spread out using the hashing function. It prints the key and it prints the value, and then it prints the position, and so that leads to very pretty stuff. Then we print the `length` and the `alloc`, and so this is great for debugging—great for debugging for us.

That reviews that the `items` is a sparse array with `NULL`s being our way of marking emptiness. Again, if you go back to the `_new`, we allocated it and we set everything to `NULL`.

Let's go look at the `_put` because that's where all the good stuff happens. It's a bit of work—can I get it all on one screen? No, I can't get it all on one screen. We'll just work through it. The first thing we have to do is we have to figure out which of the slots in this array the key belongs in—which of the slots in the array does the key belong in? We're going to use a utility thing we wrote called `p1dict_find` to say, "Find me the entry in the array that is the right entry for this particular key."

Let's look at that `p1dict_find`. This is pretty straightforward. This is open hashing, and the way open hashing works is it starts by doing a hash computation to figure out a position in this array of `items`. `get_bucket`—you've seen this in other code that I wrote—`get_bucket` is just a crappy little hash function that does a shift and an exclusive OR repeatedly going through the entire string with the idea of creating a pseudo-random number that is deterministic based on the string that I can then take the modulo of the number of buckets. This ends up with a relatively large integer that in long strings might even overflow. Hashing computing hash functions is a research area unto itself; this is a terrible hashing function, but I've used it over and over and over again because it's short and gives me some randomness—some pseudo-randomness—but it's probably highly collision-prone.

The whole idea is if I have 2 buckets, this gives me a deterministic number between 0 and 2 (not including 2). Let's go back to the `find` operation. We get the bucket, and that bucket might be—let's say it's—let's say we've got 16 slots and they're all empty. The way it works is `bucket` will say, "Okay, you're hopefully you're slot 5." The problem is then there's what's called collision resolution, and if slot 5 is already filled, you got to find another slot, but you got to find another slot in a way that later after it's in there, you can find it again—find the key again. We do linear collision resolution, which means if we find ourselves hashing to position 5 and position 5 is full, we say, "Oh well, let's just linearly go forward: let's look at 6, let's look at 7, then 8, etc., and then when we get to the end, we go 0, 1, 2, 3, 4, 5." If we get to the point where we have checked all the slots and they're all full, then we kind of have to blow up, and that's where it says `printf("could not find slot for key...")`—that would be like throwing an exception; we'll just print it out here because that'd be like something went wrong because you're never supposed to 100% allocate a hash—about 60 or 70% is when you're supposed to quit and double it or extend it in some other way.

Let's look at the code that hunts for a starting at position 5, hunts for a free position. We say `offset = 0; offset < self->alloc; offset++`—so that's going to go if we have like 8 entries, that's going to go from 0 to 7—but we really want to start that iterator at 5 and then wrap around when we get to 8. I just call it `offset`, but then I calculate the position in the array as `(offset + bucket) % self->alloc`. If we got 8, `offset`'s going to go from 0 through 7, and if the bucket is 5, that's going to go from 5 through 7 and then 0 through 4. `i` is the circular lookup—we're doing a circular lookup in an array starting at 5. We're going to look through every if necessary every position in that array is going to be checked. We're starting at 5 where the hash function told us to go. If `self->items[i].key == NULL`, it's a great spot—that means that the hash function pointed us to an available entry and we're done, so we return the address `&self->items[i]`. Otherwise, we might have found something that's full and we don't know right now if we're going to replace this value or not, but if the key matches what we're looking for, we actually found the right one, and so we return `&self->items[i]`. If we didn't find an empty one and we didn't find one that was full with a matching key, then what we've got to do is go back up into the `for` loop and go down one. If we were at 5 and it was full but the key didn't match, then we would go to 6; if 6 was full and the key didn't match, we'd go to 7; if 7 was empty, then we're done, so we say, "Seven's the where we're going to go." If you think about this for a little while and you can go read the lecture slide on open hashing, you can see that as long as there's space in this array and it's not completely full, eventually we're going to find a place. We're either going to find a place that matches the key or we're going to find an empty place, and that's what `find`'s job is to do. Again, as long as `resize` is working and we never let it get to be above 70%, we can always find a slot for the key. When we say `printf("could not find slot for key...")`, that's really traceback time because that means that the thing above us (which we're going to look at now) is going to blow up.

Let's look at `_put` again. A lot of work gets done in `_find` where we hash the key and then we do the linear collision resolution, and we either have an empty entry or we have the actual entry. The first `if` statement we have afterwards is: if `old` is not `NULL` and the `key` is not `NULL`, that means we just found it—which means all we got to do is replace the value; we don't have to add any entries—the index is great, the array is great—so we just free the old value and we `malloc` the new value and then we just `strcpy` it in, and away we go. That's when we did the 'Z' = 'W'—that was the code that ran to basically say, "Oh well, we found 'Z', so we just have to free the original string" (the original string is "catchphrase") and the second string is 'W', so we're replacing "catchphrase" with 'W'. This little bit of code right after the `_find` is the thing that does "here we found it."

But that's the second one. Let's go back to 'Z' = "catchphrase" because 'Z' = "catchphrase" is not found because we're starting with an empty array, so that means that `old`—we're going to get an `old` because the hash will find a slot and that slot will be empty, and it'll give us back to us, but `old->key` is going to be `NULL`—which means this one is available, which is cool. Now this is the tricky bit—this is called rehashing. This is when our length is greater than or equal to 70% of our allocation, which means this array is more than 70% full—that's when we're going to do this reallocation. I'm going to ignore that whole `if` statement for now; I'll come back.

So we're processing 'Z' = "catchphrase" here, and 'Z' ends up in `[0]` of the array. If it's time to insert, this part is really easy. It's time to insert; we're going to allocate the key, `malloc` the key and the value, `malloc` the value and `strcpy` them in. `old` already exists—`old` is a pointer into an entry into an array that's got a key and a value. We don't have to allocate the `old` itself because the `old` is already in the array, but we do have to allocate the strings that we've been passed as parameters, and then we add one to the `length`. That's basically how it ran when we're doing 'Z' = "catchphrase"—at the end we had 'Z' in position 0, we had a length of 1, and an `alloc` of 2.

Now we're going to look at that—and you'll notice my `TOOBIG`—let's go back to that now because we're going to look at that; this is kind of tricky. This whole `self->length >= self->alloc * 0.7`—it allowed me because it was only 2 items—it allowed me to fill it up completely because 1 item is only 0.5, and so when I put "Sakai" = 'B' in, I didn't trigger the reallocation, so it just put it in position 1. But now we're doing 'C'—and it's like "I could not find slot for key Sally"—so that means it searched—let's go back to `find`. I guess this is not really a traceback—this is just a fact. It went and looked; it hashed the—what's the key on that again? "Sally"—it hashed the "Sally" found a starting point with bucket that the hash just found a bucket, and where did "Sally" want to go? "Sally" ends up in 3, but it would probably have been a 1—would have been bucket 1 before it got expanded—and then it looked through the whole thing (which in this case was only 2) and it couldn't find either an empty one or one that matched "Sally," and so we say, "Ah, can't find it," return `NULL`. We get back to `put`, so we're doing "Sally" now, and we find `old` is actually `NULL`, so this code doesn't run—so we didn't find an entry; `old->key` is not even allowed—we're not even allowed to say `old->key` because `old` is `NULL`. Now `find` didn't find it, which could be bad, but we're going to fix it. Come back—we're going to fix it. We're coming through here and we're saying if `self->length` is too full—greater than 70% full—then we're going to make space. You can see here in the output it says "we are making space for Sally"—we're still in the middle of the `put` of "Sally" = 'C'—and so we're going to grab a copy of the old allocation number and the old items—those are just integers—and then what we're going to do is we're going to make a brand new empty `items`, and so we are going to double the size of our array and then we're going to set the new `items`—that's why I had to store `old_items` here—we're going to set the new `items` to be 4 `dnode`s. It's an array of 4 `dnode`s. Now we got to be really careful—this is kind of like a constructor for that `items`—we're going to set the key and the value of the newly allocated 4 items in that array to `NULL` because they start empty. We're kind of creating an empty array that's twice as big. Now what we got to do—this is why we call this rehashing—we got to go through the old array and find all those items, and then we got to add them in the right spot. This is where you'll notice that 'Z' was in position 0 and 'Z' ends up in the reallocated—rehashed—array in position 2, so you really have to rehash it because all the rules in the new one have to be followed—the initial hash, the linear resolution of conflicts, collisions, etc. You really think of this `items` as a brand new one, and we got the old items sitting there not much longer. We're going to go through them all and we're just going to add them again.

We're going through all of the old items; if the `key` is `NULL`—that's one of the empty slots in old items—`continue`. Then we're going to call `find` again, and the key thing there is that's why we made `self->items` be the new thing, and so we could call `find`. The new items is completely empty, but `old_items[i].key` is the key, and then—let's see what we got here—if `new_item` is `NULL`, that means it didn't find space. Now we just doubled the space, so that shouldn't happen. Given that the keys in old items are already unique (because this is a dictionary), we should never find in the new empty the key twice, so that basically says, "Oh, it's already in there," and the answer is—wait, wait, wait—we started with an empty one, so `new_item->key != NULL` is a bad thing, but it should never happen because we're going—we have unique—each key is unique, there are no duplicates, and so as we're inserting them again into a new hashmap array, we should never get it. That's why it says "very bad news"—that means that we either couldn't find space (I don't know why) or it's already in there (I don't know why either). That means that this is like traceback time—this is like the runtime library is not well formed and we made a bug in our runtime library.

Then that means that `new_item` should be non-`NULL` and it should be empty, which means we can just like copy—this is just a pointer copy—it's not actually the stuff because we're taking the key—the `key` is the pointer to the key string array and the `value` is the pointer to the value string array, so we say `new_item->key = old_items[i].key;` and the same thing for value. Now what we've done is we've copied all of the old items and we've positioned them correctly in the new items. At this point we're done, and the `free` here is simpler because we're not freeing the strings because we just copied those; we are freeing the array. We're freeing the old array—`free(old_items)` frees the old array. Now what we need to do is we need to search for the position because we're going back to `put` "Sally" = 'C'. "Sally" is the key that we're putting in, so we just made space for "Sally." Now again, if "Sally" was already in there, this code would have run and we'd be done, and so we have to relook in the new—the newly expanded array—we got to find the right spot, and again if "Sally" was already in there, this code would have been run and we'd never be down here. We have to redo this and say, "Okay, where is 'Sally'?" In this case, we really—"Sally" should be—long because we just made more space, and so `old == NULL` would mean we don't have—we still don't have space for "Sally" even though we doubled the darn thing—or yeah, we doubled it, and `old->key != NULL`—that means that "Sally's" already in there—well, wait a second—if "Sally" was in there, we'd not even come down here. Again, you put out these kind of traceback-y—very bad news—that is like somebody—our code—the library writer—our code is messing up. So `old` is really supposed to find no matter what—we're adding "Sally" to the dictionary—`old`'s got to find a slot for us or we just—or our code is broken. This is me debugging and leaving this in you know just to make sure like, "Oh man, that is impossible; should never happen"—but I'm going to say "very bad news." So it finds a slot and then we just copy the key and the value and increment the length.

This whole `realloc` thing is kind of new; I don't think I did this when I did the Kernighan and Ritchie because the way Kernighan and Ritchie does it, you can just keep extending those linked lists. If we look at the `_put` in the Kernighan and Ritchie code, you'll see I do a `get_bucket` and I find a bucket, and if it matches, there's always a bucket in this one because it's the buckets are pointers to linked lists, so there's always a bucket—there's no resolution by linear collision resolution. So `old`—if we find it, we just copy the value in (this I had integer values), and otherwise you just append to the end of the tail of the bucket using `self->head[bucket] = new`, etc. At that point, this is just a linked list. In K&R dict, we don't have to reallocate. Now you would want to reallocate at some point because then these chains get too long, and so it's not like you don't have to reallocate with these chains—I didn't write it—so the reallocation would be sort of in the middle of `put` and it'd be very complex code, and it would be actually probably about the same complexity, maybe a little bit more complex than what the Python 1 implementation was.

With that, I think I pretty much have covered the essential differences between the Kernighan and Ritchie dictionary code that I wrote and the basic approach using an array of `dnode` items. If we look at `find`—linear collision resolution—the linear collision resolution is tricky stuff, and so you want to take a look at that and understand that very carefully.

I hope that you found this lecture useful. I think the next thing we're going to talk about is how dictionaries changed from Python 1 through 3.6 all the way up through Python 3.7, because the dictionaries did change and got a lot better. We'll talk about that soon. Cheers.

Hello and welcome to another programming walkthrough for C Programming for Everybody. This is one of the last walkthroughs for the epilogue code, and in this walkthrough we are going to look at how the internal data structures in Python for dictionary changed between the first version and the 3.7 version. We talked previously in `p1dict.c` about in effect Python 0.01 through Python 3.6, and then Python 3.7 and later has a new dictionary that maintains insertion order, but it also saves a lot in terms of efficiency.

Here is our approximation and simplification of the Python 3.7 dictionary. Let's talk a little bit about the problem that the Python 3.7 dictionary solved by looking at the Python 0.01 dictionary. If you listen to the Guido van Rossum video that I've got, these key-value pairs in the real version of the dictionary stores a pointer to a key, a pointer to the value, and the hash value so it doesn't have to recompute the hash. Now I kept it simple and all my stuff was going to be small, so I didn't do this optimization to recompute the hash—I could have but I just kind of want to keep the code as small as possible, so I just recompute the hash in the few places I need it. But this means that in a 64-bit system, this is three 8-byte values = 24 bytes. The load factor—we never let the load factor get above 0.7, which means that by definition, the larger the structure gets, the larger the wastage is: 30% of the entries have to be empty in the key-value pair array, and again that's 30% of 24 bytes wasted—30% of the size of the array times 24 bytes—that's always wasted; you cannot not waste it. What happened is that in the Python 3.7 version, in effect `items` started being treated more like a simple linear array of pointers to key-value pairs. Now you got your key-value pair—and in Python, it's key, value, hash, and a few other things—so this is a larger data structure; `dnode` is a larger data structure. Then we have a separate simple integer array that is the index. `items` is an array, and `index` is the offset into that array, but that's just one integer. We're going to do all the hash indexing and collision resolution in this `index` array, which itself is a much smaller item. I'm going to just make—and I don't know if Python does this—I'm just going to let `index` be twice as long as `items`, which means from an indexing perspective, we never get a load factor above 50%, and we're only going to extend the array when we run out of space in `items`, and we're going to store the key-value pairs linearly (0, 1, 2, 3, 4, 5) in `items`. We're just going to reallocate. In many ways, all of a sudden the kind of realloc—if we go back to the P1 list, the `realloc` code in `pylist_append`—you're going to see that it looks a lot like the `realloc` pattern in the Python list because it is an array. The actual key-value pairs are stored linearly in an array, and that's also how you end up with maintaining insertion order—they tried to maintain insertion order, but at some point if you're just using a linear list (0, 1, 2, 3, 4), insertion order is going to be maintained, and if you delete one, you shift them all up. I would guess that ultimately inside of Python itself after 3.7, there might be some overlap in the code between dictionary and list because they pulled out the hashing lookup in this separate data structure which is an array of integers.

`get_bucket` is the same; it allows a hash function—I made it as small as I could just so it didn't take up a lot of screen space. If we look at the constructor `p3dict_new`, we see we're allocating the actual dictionary object and then we're allocating two key-value pairs (two `struct dnode`s), and then we're allocating four—two times the `alloc` size of integers. Our `index` is 4 and our `dnode` list (our `items` array) is 2. We don't have to initialize the key-value pair array—the `items` array—because we know with `length` which ones are valid and which ones aren't valid, but we do have to take this new `index` and put -1 in there. We did this a little differently in Python 1 dictionary—we used `NULL`s—but right now I'm just—it's an array of integers and the -1 is going to be my marker that's going to be my marker to say "this is an available index slot." That's what the data structures look like.

Let's go ahead and run the code. Now you'll note that this code is in effect exactly the same as the P1 dict code that we went through before, and so we'll run it and it will look stunningly familiar. We're putting 'Z' = "catchphrase", putting 'Z' = 'W', "Sakai" = 'B', "Sally" = 'C', 'A' = 'D', and we're printing it out. Now we're printing it out—this is like an iterator—so 'Z' = "catchphrase" and then 0 is the position in the `index`, not the position in the `items`—it's the position in the `index`. This is in `index` position 0. When we get—so we see 'Z' maps to 'W', "Sakai" maps to 'B', and they're in `index` positions 0 and 1. It's kind of hard to hash, and we don't have to rehash until it's completely full because we have 2 items—the `alloc` is 2—so we can put 'Z' = 'W' and "Sakai" = 'B'. Remember that `index` is 4 when `alloc` is 2, so `index` has 4 integers, so we still have a load factor of 50%. Now what happens: we're going to put "Sally" = 'C' in, and now we have to extend the `items`, and we automatically extend the `index`, so we have a 50% load average before the extend and then we have a 50% load average after the extend—well, actually less than 50% load average—but the point is because I just by definition had my hash `index` be double the length, I never get to a load average of 0.5 above 0.5. Again, you can make this more complex and let the load average get to 0.7, but I'm keeping it really simple. The other thing that you'll notice in the rehash—again thinking back to the Python 1—so you'll notice that the hash position of 'Z' just like in the previous one after it went from 2 to 4 went from position 0 to position 2, and I talked about how it's not going to completely move randomly but it hopped in this case because whatever the hash value modulo 2 was 0 and modulo 4 was 2, and that's because 0 is modulo 2, so these things kind of go by powers of two. But 'B' = 1 stayed in the same place, etc. But here's the thing: notice the order of the things printing out—these 0s and 1s, etc.—that's the hash position, but it's not the position in `items`. So 'Z' = "catchphrase" is item 0; 'Z' = 'W' is in item 0; "Sakai" is 'B'—that's in item 1; hash position—so 'Z' = 'W' in this output is in hash position 2, but `items` position 0. You'll notice that insertion order is maintained in this unlike the P1. Again, this wasn't to make insertion order work—it was a side effect of changing the data structures to make `items` be just an indexed array starting at 0 and pulling the hash computation into its own separate data structure.

Let's take a look at `put`, and of course the first thing we see is `p3_find`. Let's go to `_find`. Recall from the previous one that the goal of `find` is to find a bucket position that's free and available. `get_bucket` is just the hash computation for that particular key we're looking for, and we have the same kind of circular—this will give us a number between 0 and 7 if there's 8 entries, or 0 through 3 if there's 4, or 0 through 0 or 1 if there's 2—and then we have to go with the circular look. But you'll notice now when I say `for (offset = 0; offset < self->alloc * 2; offset++)`, I am now looping through the `index` array—not the `items` array—and I do the same little trick to do the modulo so that it goes like 5, 6, 7, 0, 1, 2, 3, 4—so `i` goes 5, 6, 7, 0, 1, 2, 3, 4, which is exactly what you need to do to do collision resolution using linear probing—which is the way we do it—and it's very simple. If we find an empty spot in the `index`—now the data is not an index, the data is still `items`—if we find an empty spot in `index` (meaning it's a -1), that's a free one, and that's what we're going to return. Notice that in this one I'm returning an integer rather than a pointer. I probably should go back and change all those others to return integers instead of pointers because I think it makes the code easier—looks a little more complex in some places but easier to understand in other places. If it's -1, we're done. If we care, we look at the key and we find in `items`—now this one's a little trickier: we're comparing the key to `self->items` (which is the key-value pairs), but `self->index[i]` is the position within `items` of a particular key-value pair, so we have to look up using `self->index` to find the right spot because `self->items` is like a linear list—it's not really a hash map; the only thing that's hashing here is the `index`, and then we go grab the `key` out of the thing, and if we match it, we're like, "Oh, this is the position—oh, by the way, I found it." So in our calling code, we'll check to see if it's empty or not, but right now if it's empty, we return `i`; if it matches, we return `i`; otherwise, we keep incrementing.

The key thing is because the load factor is only 0.5, this is always going to succeed—that's another nice thing about this—it always is going to succeed because when we increase the size of `items`, we also increase the size of `index` so that `index` is always two times the size of `items`, so we never get a load factor above 0.5, which means this feels to me like a lot more reliable code. If we get—if we don't find an empty slot (which in the other one that was a trigger for reallocation), but in this one we reallocate differently—so returning -1 is just like not a good sign.

Let's take a look again at `put`. This code here when we do `position = p3dict_find(self, key)`—we basically say if the position is not equal to -1, that means this is a valid entry, which means we're replacing the value. That's the scenario where we have 'Z' = "catchphrase" and then we say 'Z' = 'W'—we're just going to replace the value; we're not going to change the key—the key is already in the right position; the key is already hashed properly; the `index` is correct; the `items` is correct; and all we need to do is grab the `value` and get rid of it and then `malloc` the new value and `strcpy` it in and we're done. So if we find it, that's great.

We don't find it; we have to insert it, but we know where to insert it right here. But now what we do is we simply say if `self->length >= self->alloc`—that's when we're going to expand it. Here we're saying if `self->length >= self->alloc` (not 0.7—now the `alloc` here is the number of items in `items` which we're using linearly, which means we can fill it up 100% before we have to extend it), so we're looking to see if the length is greater than or equal to `self->alloc`. Here we were looking as "is the length greater than or equal to self->alloc times the load factor 0.7"—that's when we triggered in Python 1 dictionaries. But if we look at this again—this is that duality between Python 1 lists and Python 3.7 dictionaries, because in a sense the `items` is just a list. So if `self->length >= self->alloc` (which means now it's full—it's 100% utilized; there are no spaces in `items`)—if `self->length >= self->alloc`, we're going to extend it. That means that this code here—`self->length >= self->alloc`—is really quite simple. We just realloc the `items` (realloc twice as big in this case), and so that is like exactly copied from the list—we just `realloc`. But now we got a little bit more work to do in Python 3 because the `items` was easy—we just `realloc` it; we did exactly what lists would do in this situation—but now we got to fix the `index`.

`self->items` at this point is right because `realloc` did all the work for us—we doubled the size of it but then it copied all that stuff. The other thing we don't have to do here (which we did have to do in Python 1) is we didn't have to set all these new items that have been allocated because in `items`—it's like a list—`alloc` and `length` is all that matters, and we haven't changed `length` yet; we have changed `alloc`, so the fact there might be garbage in all that new data—it might be zeros, might be garbage—is okay. Now what we're going to do is rebuild the `index`. `items` hasn't moved, and so we don't need it—we just `free(index)` right now. Remember `index` is that integer array that's twice `alloc`—so now we just allocate another integer array that's twice the size of whatever we've got allocated in the `items`: `self->alloc * 2 * sizeof(int)`—boom. Then we just have a little `for` loop: `for (i = 0; i < self->alloc * 2; i++) index[i] = -1;`—what we're doing is we're creating a new completely empty `index`. The key-value pairs are just sitting there happy as a clam in `items`, but now we got to make a new `index`.

We're going to refill this `index`, but it's really simple. Now we're going—not to `alloc`—`for (i = 0; i < self->length; i++)`—now we're going to go through the `items` and that's `length`, and then we're going to call the `find` operation based on the `key` of each of the `items`, and that's going to give us a position, and it's going to do collision resolution using linear probing. At that point, all the `index` at that position is the position is where in this array should it go, and that means that if it's in the third position in the hashmap and we're looking at the 'Z' (zeroth position in `items`)—`i` is 0 and `position` is 3—and so this code if you compare this code again—it's better memory-wise—if you compare this code to the code inside—if you compare this rehash code between the Python 1 code and the Python 3 code—and oh, I don't even do it in K&R because it was going to be so ugly I didn't want to show it to you. It's ugly in Python 1; it is pretty in Python 3. You look at this for loop and you'll be like, "Why didn't they think of that back in 1989? Why did it take them until 2018 or something to see this?" It's a beautiful data structure.

Here we are in this code where we have refilled the `index`, and again `self->index` is changing, and because that's how the conflict resolution works, positions in the `index` might be different before and after. After that, we're done extending. We're going to have to do the actual insert because the reason we extended is we're going to insert a new thing—in this case, if we look at we're trying to put "Sally" = 'C' in, then we extend from 2 to 4 and now we're like done extending, and so we got to put "Sally" in. "Sally" is going to go in, and this is the insert code that we've already looked at, but we do have to go find its position—the position of "Sally"—because we found it before in the pre-expanded `index`; now we're finding it in the post-expanded `index`. But then we just allocate the `key` and the `value`, copy them in, and then add the key-value pair at the end of `length` (which is not `alloc`, but `length` is like the next position in that linear array of `items`), so we do `items[length].key = key`, `items[length].value = value`, and then we set the `index` to be pointing at this entry in `self->items`—because `index` is an integer, so it's like if we're putting it in—so if we're expanding from 2 to 4 and we're going to now use 3 (position 2 actually), `self->index[position]` (whatever the hashed position is, computed by hashing and linear collision resolution) = `self->length`; and we add one to the `length`. If you watch this stuff, it just—of these four lines of code, only one of those lines has to do with hashing, and that is the `self->index[position] = self->length;`—we're recording it; it's kind of like recording a cookie crumb in the Hansel and Gretel sense. We're just remembering in the `index` where that is so we can jump to the right position in `index` quickly using hashing rather than doing a linear scan of the key-value pairs. But literally, if you took this `index` away, you have just a list.

Let's look at Python list—yeah, this is simpler because I'm not—but all it does is it extends; this was a list of strings, so it's actually a little simpler. All it does is it copies the string and then puts it at the end and then adds one to the `length`—and it's done. The Python 3 dictionary does that—it's kind of cool. As we put "Sally" = 'C', it extends it; it recomputes the `index`, and that's why the hash position of 'Z' moved, but not the position in `items`—the position in `index` moved because `index[2]` maps 'Z' = 'W' in position 2—that's the `index` position, not the `items` position. The `items` position is just like a linked list: 'Z' is in 0, "Sakai" is in 1, "Sally" is in 2, and so that's insertion order, and everything works pretty well.

For me, as I think about the Python 3 dictionary and compare that to classic Kernighan and Ritchie dictionary (where the classic Kernighan and Ritchie dictionary was so complex on rehashing that I didn't even write code for it), I'm like, "Now let's pretend that's not a problem," and now I can tell you in the Python 3 code I can tell you I can go all the way through the rehashing and tell you that it's some of the more beautiful code that I've seen.

I hope you found this valuable. Cheers, and hope to see you online.

So now let's talk about what happened between Python 3.6 and Python 3.7, where dictionaries began to maintain insertion order—not key order, but insertion order. The basic idea here is that hashing is a quick way to find a starting position in an array, but it doesn't necessarily mean that everything has to be stored in hash order. What happens now—and you saw this in the code we wrote with trees—the tree map exercises—you can have more than one data structure that you're maintaining at the same time, and that's what's happening in Python 3.7.

Python 3.6—we made a big fuss about how there was no order, and when you go through the code walkthroughs, you'll see that sometimes the order changes at the moment of rehashing. The order is pseudo-random as it were, but the order can then change at any moment because of rehashing. The pseudo-randomness is because of hashing, and it's not even consistent from insert to insert because rehashing—and not database—hashmap reorganization.

Python 3.7 separated the notion of the hash index from the key-value store, and so this leads to the fact that iterators that go through Python 3.7 dictionaries function much more like Python lists which are iterated in key order. Now you don't have a `[0]` or `[1]` because dictionaries don't want to give you that semantic, but it basically is a Python list plus a hash index for quick lookup and quick inserts and gets. Iterating through the dictionary is just like the Python 1.0 list, and key lookup by key and insert by key is still very quick.

I have a whole long walkthrough that goes through all this, and I'll just kind of give you the high-level picture, and that will help you when you go through the walkthrough. If you look at `struct pydict`, it's got an `alloc` and it's got a `length`, and it's got a `struct dnode *items` that is an array of items. But now we have an integer array that's `index`, and in the code that I wrote I just made `index` be twice as big as the number of items, and `index` was twice as big as the number of items in `items`. That basically meant that I always had space, and so I ended up with a load factor of 0.5. If you look at `items`, it's a list, meaning that we insert 'Z' = "catchphrase", 'Z' = 'W', 'Y' = 'B', 'C' = 42, and they maintain insertion order, and a new insert is just done at the end. We're seeing here a list that's 3/4 full, but we don't care about that in the same way as we did in the Python 1 because the load factor of the `items` is irrelevant—it's the load factor of the `index` that matters. Because I'm making the `index` twice as large as `items`, it never reaches a load factor above 50%, meaning we reallocate when we need to make the list bigger, but then we also make `index` bigger too, and so we never exceed a load factor of 50%, which makes things really smooth and really easy.

The key thing is the `index` is an array of integers, and what's stored in each integer (as you can see with these arrows) is simply the index that the key-value pair lives in the `items`. This is kind of two simultaneous data structures: the `index` is a hash; `items` is a list; and `index` points to the offset within the list. I didn't do it, but Guido could have easily—they could have shared some of the code and some of the optimizations between list and the `items` in a dict. I'm not going to go into it; I do have a code walkthrough that takes a good bit of time that goes through all this code. Just remember this picture—it's really kind of extracting the hash index into its own table.

In summary, we learned from Guido surprisingly that he loved `realloc` and extendable arrays of pointers to his objects. Linked lists are not hardly used in Python's core data structures, and it turns out to be a really, really good choice in retrospect. The code is surprisingly simple once you start taking a look at it, and you're kind of glad—I was kind of glad to leave linked lists behind even though I'm pretty good at linked lists. Moving memory management into Python from `realloc` was something that happened like 10 years later that Guido mentioned, because `realloc` wasn't as predictable as he wanted it to be. Eventually there's this concept of garbage collection which is underneath `realloc`, and it was too difficult to hope that `realloc` was going to do the things that Python wanted done. The places in the code that you've looked at here that use `realloc` now use a Python allocator, and `realloc` is—what happens is `realloc` gives us bigger chunks of memory and then Python manages those and garbage collects them and cleans them up. That's the modern era of Python; it really depended a lot less on the cleverness of `realloc` because it just turned out to not always be as clever as we thought.

But there's more. Guido and I didn't stop talking after we talked about the data structure shape—the whole surprise linked list thing. I was like, "Oh, and so if you recall, I had this picture which was kind of like not just how things worked—I was placing in this picture I'm placing C in the context of all the languages that influenced C and all the languages that C influenced." You've seen this picture before, but what I wanted to talk to Guido about is I wanted to talk to him about what were the influences on Python—C, C++, ABC—and as you will see in the video, Modula-3. I wasn't expecting that, but I was expecting—I don't know what I was expecting—I do know what I was expecting: I was expecting that he didn't like C++ and he loves C. I forgot—I didn't know as much how strongly ABC had influenced him. There was in ABC much to like and for him much to dislike. C++—something Guido used; he wrote code in it; he wrote a series of experimentations to some degree—I guess maybe his question was, "Should I—is C++ so awesome that I can get done what I want to get done in Python in C++?" He did some C++ experiments that he found somewhat disappointing, and that's why he used C instead of C++—he could get done what he wanted to get done. Guido chose C as a language to build Python, but Guido learned a lot about how to layer object-oriented concepts on top of an otherwise procedural programming language. C++ had a big influence, and I bet at some point he thought C++ was the answer and then said, "No, I got to use C." Of course ABC—if you look at the Wikipedia entries, ABC influenced Python, and the answer is yes, but it influenced it more than you might think. There were things that Guido liked and things that Guido didn't like about ABC—places he wanted to improve. ABC had a lot of cool types; ABC handled allocation and deallocation using reference counting—Guido liked all that stuff. But it used B-trees internally, and B-trees are not binary trees—B-trees are a thing that's most commonly done on databases. The other thing is that it had no mechanism for user-defined classes; all the concept of object orientation was in the language itself and in the language implementation itself, and there was no chance for users to define their own objects in ABC. ABC did what it did well, and Guido knew ABC well and worked on ABC and knew what he wanted to take from ABC and what he wanted to build beyond ABC. I think that in some ways, the language ABC is kind of pretty—I can read that and you can see things like `split`, `in`, and other concepts; the `for` loop, the sort of implicit iteration in the `for` loop—`for line in document`—you can see that just came straight to Python, except he made it all lowercase of course. ABC was kind of COBOL-like where you would want—"how to return words do" is a little tricky. He also wanted real object orientation and he wanted to stay much closer to the C libraries because ABC didn't really care about being able to call like C string libraries or C socket libraries or anything like that, and he wanted lowercase keywords.

Another thing that surprised me was the fact that Modula-3 was a significant influence. Modula-3 was a rather European-centered language; it kind of came from Pascal, which came from Zurich—and so this was the kind of thing where folks like myself in the United States really didn't think too much of Modula, but Guido was clearly investigating how to do things, and there were some really good ideas in Modula-3, and he went and talked to the folks at Modula-3. The concept of `self` as the first parameter is a way to layer an object-oriented mechanism on top of a procedural language; the concept of `self` was inspired by Guido's interaction with Modula-3.

I'm going to give Guido the last word here. I'm going to put the second half of my interview and just let Guido talk about what inspired him as he was designing object orientation in Python.

**Dr. Chuck**: Can you walk us up to the inspirations and the history of how perhaps ABC got so good at object orientation?

**Guido**: ABC was actually not object-oriented. ABC had a fixed set of data types; while the data types were composable—like you could have say a list of integers or a list of strings—and those would share the operations on lists, but there was no concept of class, there was no concept of users defining classes, there was no concept of subclassing either in the implementation or for the built-in types. ABC had a bunch of really convenient to use primitives, but they weren't really object-oriented.

**Dr. Chuck**: They did a lot of work for you; they weren't really OO. That's correct, and they even insisted that there was only a single numeric type so they could sort of not deal with the complicated hierarchy of integers and floats and rationals.

**Guido**: When you started Python, you had object orientation very front of mind—not just a convenient set of types but a genuine set of object-based primitives. Where did you—did you read that in—did you read that somewhere else?

**Guido**: I was familiar with C++. I think that might have been the only object-oriented language that I knew at the time—at least I can't think of any. I read a big book about Simula, which is the sort of the granddaddy of all object-oriented languages; I don't think I ever managed to get my hands on a Simula compiler, and I have to admit I also only skimmed the book. Had you written C++ before? Yes, like what kind of how much have you written C++? Enough to invent—I forget what they're called—the pointers that are like automatically ref-counted. So I built a smart pointer or ref-counting pointer on top of C++ so that you would not lose your sanity while working in C++. I was very familiar with ref counting because ABC's implementation is written in C and everything uses reference counting, and it works out better in ABC because there are no cycles possible in the data types because there are no mutable data types—you can't have an object that contains itself or references itself directly or indirectly in ABC. I don't think that I sort of realized all the details of why that is important, and I didn't care because pragmatically those things aren't always as important as they seem to be theoretically. Anyway, I was very familiar with reference counting in C for how it was used for ABC. I think that's where I learned about it, and I didn't sort of hear much about it elsewhere. Then at some point when I was teaching myself C++ (this must have been in the mid-'80s), one of the things I tried was—my experience with ABC and reference counts in the implementation was that there was very error-prone; we regularly had to deal with bugs in the implementation where we either leaked memory or crashed because we had freed things early, and it was always like, "Oh, there's a missing incref or decref," and of course the missing decref is much harder to debug because you leak a byte here and you leak a byte there and nobody notices because people didn't write large applications in ABC. Someone probably put me on the idea of in C++ you can overwrite primitive operations to the extent that you can build automatic reference counting, and I built that for some toy application and played with it and realized that it didn't work right. The problem was that—and I probably didn't know enough C++ at the time, or possibly C++ hadn't developed certain subtle mechanisms like move operations—it was very crude like overloading assignment that was basically what I did. I found that where if I had handwritten reference count operations, I would sort of know, "Okay, this object is owned here, so we pass it to some function; that function doesn't have to increment the reference count just because it's using that object because it's not going anywhere as long as the caller of that function has a reference to it." On the other hand, the automatic reference counting as I had implemented it using C++ would say, "Oh, we're passing this thing as an argument to a function, so increment the reference count; oh, that function returns, decrement the reference count." So there was much, much, much more reference counting activity, and that part I didn't like. Python still does it manually and is written in C, not in C++, but somehow I picked up the idea of vtables or at least arrays of pointers to functions as a handy way to implement objects.

Actually, initially for the first probably six months, Python was not object-oriented in the implementation, and so very few people saw that—like a handful of my co-workers saw that. The implementation had this notion of "you can implement an object type by putting a bunch of function pointers and a bit of other information in a standard structure that describes the type"—I called it a type, not an object. So in a way, you were emulating C++ as a way of kind of like creating a perception of object-oriented programming without truly being an object.

**Guido**: Wait a second, there is another step that I just missed. So in around '88, I spent a summer as an intern at DEC SRC, and I talked to the designers and inventors of a language named Modula-3. They were like putting the last proofreading efforts for the Modula-3 report, but they had built a Modula-2+ compiler they called it Modula-2+, and in their documentation (either the draft of the Modula-3 manual or the internal Modula-2+ manual), I learned this concept of how Modula-2+ and 3 do kind of not quite object orientation, and I think they meant it as sort of a reaction to how it was done in C++. They said Modula-3 is not actually an object-oriented language, but the sort of the key part of object-oriented use where you define a class through a bunch of functions and the notation where you say `object.method` and then the arguments instead of `function(object, ...)`—they said if you use that notation `thing.method(...)`, thing had to be something that had a type—I think it was a structure type that had a bunch of pointers to function pointers in it. The method names were simply fields or members of that structure in Modula-3. To create the equivalent of a class, you defined a structure that had a bunch of function pointers; they were all typed so you could say, "This is a function that takes one argument of this type and it returns blah blah," and then a bunch of those with names. The trick was if the compiler sort of noticed that you were using that and you were calling it, it would say, "Oh, we're going to insert the thing whose method you just used as the very first parameter to the function." This is where Python's explicit `self` comes from exactly. All of that is Modula-3's design that I copied. So originally in Python, I didn't have a user-level notation to even do that; I only had—the type system was only extensible by writing a C extension.

**Dr. Chuck**: So the author of `class` keyword—what we think of—the `class` keyword was not there for the first probably five or six months.

**Guido**: It wasn't there, and we think we had an intern who knew C++ better or who somehow had the right—liked it better, who knows—he was younger than me—and he said, "Hey, if you want to give users the ability to define their own class, here's a hack how you could do it: you add this little bit of syntax and then you map it to this structure at the implementation time, and it all works." That's five months in. Everything else was working—we had a working interpreter with the REPL and integers and floats and strings and tuples and lists and dictionaries and functions and types that were sort of internal things. I think even then you could ask for the type of an object.

**Dr. Chuck**: At the time in these first six months of Python, did you feel like you were doing core research on what object orientation was going to mean in the future?

**Guido**: No, I was just hacking together an implementation of a language that I didn't know where it was going. I obviously spent enough time on it that I was hoping it would go somewhere, but you didn't think of yourself as like a—that you were going to someday write a paper about how object orientation should be done—you weren't thinking like a researcher would think. Definitely not. I was a programmer—I do not have a PhD; I was employed by CWI as a programmer.

**Dr. Chuck**: Do you now even think maybe that you made a profound contribution?

**Guido**: You're the first person to tell me that, and I'm not sure that I totally believe it. I would say that the Modula-3 inventors sort of made that contribution because they were much more sort of researchy types, theory types—they thought long and deep about all the theoretical and eventual repercussions of designs like that. I was happy to implement something even even if there were edge cases where it would just not do the right thing at all. Until we finally after about a decade or so added a cycle-detecting garbage collector to the language, Python would leak memory irretrievably in many situations where you had created a cycle and then lost the last pointer into the cycle from outside. It took a very long time before our users convinced us that there were some edge cases where that was actually a real problem, and there was no good existing solution.
