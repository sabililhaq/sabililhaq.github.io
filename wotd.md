# Writing of The Day (WOTD)

## 09/11/2026 docker 
Docker is containerization platform that enables consistent and seamless deployment across different environments.
One of the problems Docker solves in dependency inconsistency. For example, an application might use specific Node.js version or tools. Traditionally it rely on host operating system that might be shared with other application that use different Node.js version. Docker packages this dependencies into one entity called image.

Docker have 3 fundamental concepts; dockerfile, container, and image.
Dockerfile is where we define all dependencies required by our application. Its like a blueprint.
Image is immutable version of Dockerfile, where it build the actual defined Dockerfile.
Container is running instance of Image.

Docker also have a registry concept, which acts like distributed system of images. Common example is docker hub and AWS ECR.

Docker also have caching strategy with layering.

## 10/11/2026 idempotency 
Idemopotency is a concept of acknowledged a retry. In software & distributed system, retry is normal thing.
The most common example of this is a transaction. Client connection to our server is cannot always be trusted. They might do same request multiple times, intended or unintended. Idempotency acknowledge this by treat this as normal thing. In transaction case, multiple same request will result the same thing. If they want to charge customer 200$ of their balance, if it already processed once, next step will ignore this.

### backpressure
Backpressure is a distributed system flow control mechanism by a service try to tell their upstream that it is currently at its limit. 
Common example is Kafka. Kafka message queue might have multiple producers that fires events that expected to be processed, but surpassed their limit of computation (consumer). Usually, upon full capacity, it will reject producer and tell them to retry again later.
This is to avoid a service having too much load that might lead to increased latency and even service crash.
For example, suppose kafka can only store 1k messages. In normal scenarios, messages flushed by consumers processing the request. But consumer currently crashed, then the messages will accumulate. Producer only know that their request being processed. In reality, request number 1001 are not even received in the kafka buffers, even worst, kafka buffer might crashed.

Related concepts: throttling, rate limit

## 11/11/2026 outbox pattern, cursor
Outbox pattern is software engineering concept

### cursor
Cursor is position marker used for pagination, works on linear data.
It basically tell the system where to continue sending data, typically returning actual data and new cursor.
It avoids sending too much data in a single request, which might cause failures such as timeout or bandwidth issues.
For example, a service contains 100k records. Client might request all at once. But suppose bandwidth limit is 10k entries. Instead of sending all at once, service will return first 10k data. Because the data is sorted in chronologically order, then the cursor should be the last received data. Then client is able to fetch next 10k data, no need to loop from the beginning.

## 12/11/2026 compounding effect

Compounding is a growth process in which the returns accumulate to generate additional returns over time. In mathematics, this is known as exponential growth. As time goes by, the accumulated value increases at an accelerating rate, even though the initial gains may seem insignificant.
For example, compound interest. Suppose an investment generates a 10% annual return. If we invest $100, in the next year, the value becomes $110. Then in the next year, the return are 10% of the new value, rather than initial $100 value. In 10 years, the value will be approximately 2.5 times initial investment [1].
The example above demonstrates how relatively small interest can produce substantial growth over a long period.

[1] A = P(1 + 0.1)^10 => 1.1^10 * 100 = 259

### compounding v1
Compounding effect is growth rate that is so great as the result of progress and accumulation. In mathematics, similar with quadratic equation. As the time goes, the growth is significantly increased, altough the actual growth value seems insignificant.
For example, interest rate. Suppose investing in some stock profit is 10% a year. If we infest 100$, next year it will be 110. Then in the next year, those 10% are based on new accumulated value. In 10 years, the initial investment will be 259$ [1], which 2.5x of initial value, even with only 10%.

[1] A = P(1 + 0.1)^10 => 1.1^10 * 100 = 259

## 13/11/2026 replication
### replication
Replication is data strategy to increase data availability by making a copy of primary source of truth. In distributed system, replication is done to avoid a major problem named single point of failure, where single component as the main system, also to distribute the read and write responsibility across databases.
For example, globally distributed database like Amazon DynamoDB. DynamoDB implementing replication strategy by having one region as primary database, and might have multiple replica in other region. In this case, client will read nearest replica as their source of truth. Primary DB will always propagate data to every replica to ensure data consistency. Then if there is a failure in a replica, it can acts as fallback.
Data replication comes with trade-off, often sacrifice data consistency and latency. Multiple replica needs to be updated from primary as source of truth. Imagine need to update replica across region like dynamoDB. Client in USA is updating some entry, but somewhere in different part of world might seen stale information. This is acceptable pattern known as asynchronous replication. For highly consistent system with replication, synchronous replication is implemented, with acknowledgment needed for each replication to ensure data consistency.

## 14/11/2026 race condition
A race condition is a phenomena in software where data are in inconsistent state due to a shared resources and were accessed and updated by two or more concurrent client/executor.
For example, consider banking system. Suppose A transfer money to B, and B transfer money to C. A to B will make B balance +100, but when update is on going, B transfer money to C with same value. But because the last executed is B to C, A balance is already substract, but B does not receive anything, essentially because only first transaction of B are overwritten by latest transaction.
Common solution to race condition is a strategy called locking. Where whoever first that want to update a record will restrict the data to other thread until all process is complete. With this, notable latency are acknowledged as trade-off.

## 15/11/2026 message queue
A message queue is software component that stores messages or events which later to be consumed, acts like a communication buffer between services. The messages streamed on the message queue and later to be consumed by wanted consumer. This allows asynchronous communication pattern between services, instead of direct communication that might have timeout.
For instance, driver search system in ride-hailing app like uber. User new request on a new driver not directly processed by a service, because high chance there is currently high demand, and no worker to pick up the task needed, which is "give driver". With message queue, th request will be stored in a buffer like stream, and can be consumeable when there is available resource.
Message queue not only acts as a buffer, it also ensure all event are processed with acknowledgment after an event consumed.

## 16/11/2026 cdn
A CDN (Content Delivery Network) is a distributed service that aims to serve contents globally, provides greater accessibility and lower-latency content delivery.
A CDN acts like a globally distributed cache, usually used to serve large-sized static content (e.g. blobs) that expected to be accessed multiple times by different users.

The most common example is AWS Cloudfront. Normally Cloudfront were paired with AWS S3, for instance to serve static frontend assets such as HTML and javascript. Cloudfront distributes data to several geoghraphical points called edge locations.
It allows users to retrieve the content faster, because of proximity as less network hop needed. It also acts as cache, where user dont need to request directly from the origin server, that generally more expensive.

A CDN, like a common cache problem, comes with trade-offs. It adds complexity to the system, particularly for updated data. To ensure data correctness, specifically for highly consistent system, proper invalidations method are needed to ensure no staled data are downloaded by users. AWS Cloudfront support built-in cache invalidation upon updated data.

## 17/11/2-26 NAT 
NAT (Network Address Translation) is a networking concept that allows multiple devices to share single internet IP address to connect to the internet. 
As devices growth, so do the demands for the IP addresses. Unfortunately, the number of available IP addresses are limited, specifically limited to 32 bit. NAT solve this by enable single IP address to be used by multiple devices.
More over, NAT also gives security protection and abstraction, enable more private internet uses, especially useful for corporate or organizational uses where every internet traffic should be come and coming to a monitored entry.
NAT works by maintaining pairs of port to privateIp, called ip tables. Traffic coming to specific device will be rerouted based on those tables.
Most common example of NAT is AWS VPC (Virtual Private Cloud). It have public IP as internet facing address, and private IP for the edges. For example, the public IP is 52.x.x.x, all internet traffic to privateIps like 10.x.x.0 and 10.x.x.1 will communicate with internet through the public IP as the NAT IP.

## 18/11/2026 sharding
Sharding is a database scaling strategy to increase write throughput by spreading the data into multiple individual components, might be a logical or physical differences.
For example, consider user tables. As request growth, single database might exhausted, so we add DB sharding to two; whether the user Id is odd or even. This way, the load are spreaded into two different nodes.
Using sharding means more things to manage; the mapping of data to forwarded node need to be addressed well, especially for dynamic sharding. Common solution to this is consistent hashing.

TODO feedback

## 19/11/2026 geohash
Geohashing is a spatial indexing strategy that partitions earth coordinates (longitude, latitude) into a smaller geographic cells.
A common use case of geohash is ride-hailing services like Grab, where users need to be matched with nearby drivers. Instead of sorting all the driver around the globe individually based on distance, geohash enable to narrow down potential candidates by searching nearest cells.
Redis supports geospatial indexing with geohash encoding. Also, another popular implementation is H3 by Uber, where they partitions earth surface to a hexagonal cells, with advanced faster cell lookup called hierarchical indexing, divides region into several quadrants, following quadtree algorithm, where for each of cell having a lot of cells that are related. 
The matching process can start by searching user current location and then expanding to nearest cell until enough potential drivers are found. This somewhat similar implementation with algorithm called floodfill.

## 20/11/2026 encryption vs hashing
Encryption is cryptography [1] strategy by converting raw data to masked data, and is reversible by decryption using a key to encrypt.
Hashing in the other hand, is a cryptography strategy to convert raw data to masked data, but it only one way, that it cannot be reversed. It provides more secure strategy, since the only way to match is to hash a raw data, and see if it match. Hashing is reproducible.

For example, suppose hashing function F(x). For F(a) equal b, it will have the same result. But we cannot reverse b to know value of a. For encryption, F(a) equal b, then F'(b) should be equal a, with F'(x) as decryption function.

[1] cryptography is practice or study of techniques for securing communication and data against unwanted actors. 

## 21/11/2026 worry driven development
I like the article by sean[1]. He states that software incident/problem often comes from anxiety/panic rather than lack of technical competences.
Composure would be a very high-leverage skill for a software engineer, and arguably for anyone.
But at the end of the day, technical competence still matters. Familiarity with a problem make us more comfortable with an incident. Additionally, having a systematic approach to investigation, mitigation, and communication.

"Stop running around like a headless chicken"

[1] https://www.seangoedecke.com/worry-driven-development/https://www.seangoedecke.com/worry-driven-development/

## 22/11/2026 sdk
Software Development Kit (SDK) is a collection of tools that enable developer to build an application that need to be integrate with an ecosystem.
It usually contains ready-to-use artifacts, along with written documentations to be refered with. SDK acts as higher level abstraction of certain ecosystem, where usually involves intricated implementation. It simplify the implementation so that developers can join the ecosystem easier.
For example, consider an SDK for real-time video communication. Implementing those involves intricate technical details, particularly dealing with technologies such as WebRTC, which known more complicated than widely used REST API protocol.
With an SDK, much of this complex implementation hiden, abstracted to higher level a.k.a simpler so that it become more inclusives towards developer to join an software ecosystem. Essentially lower the barrier to ecosystem adaption.
Common example is Samsung, with their broad range of devices, they have a lot of ready-to-use SDK so they can get benefit from external developers and vice-versa.
Often SDK is mistaken as a Framework, but it slightly different. SDK often comes as an artifact, but framework defines a structure.

### good revised by chatgpt
Software Development Kit (SDK) is a collection of tools that enables developers to build applications for or integrate with a particular software ecosystem.

It usually contains ready-to-use artifacts, along with written documentation explaining how to use them. An SDK acts as a higher-level abstraction of certain software capabilities, which often involve intricate underlying implementations. It simplifies the development process, making it easier for developers to integrate with an ecosystem.

For example, consider an SDK for real-time video communication. Implementing such functionality involves intricate technical details, particularly when dealing with technologies such as WebRTC. This introduces complexities that developers don't typically encounter when integrating with conventional REST APIs.

With an SDK, much of this complexity is hidden behind a higher-level interface, making the implementation simpler and more accessible to developers who want to join the ecosystem.

A common example is Samsung. With its broad range of devices, Samsung provides various ready-to-use SDKs that allow external developers to build applications and integrations for its ecosystem. This creates mutual benefits: external developers gain access to Samsung's ecosystem, while Samsung benefits from a richer ecosystem of third-party applications and services.

SDKs are often mistaken for frameworks, but they serve slightly different purposes. An SDK is a collection of development resources, whereas a framework provides a predefined structure and conventions for building applications. An SDK may also contain a framework.

## 23/11/2026 sfu
An SFU (selective forwarding unit) is a media routing server used for real-time communication. It acts as an intermediary between WebRTC peers. It receives streaming data such as video, audio, and text, then selectively forward it to desired participants. 
Conventionally, realt-ime communication with webRTC with mesh topology requires a lot computing power and bandwidth. As participants increases, each peer need to sent data to individual peer. SFU solve this by acting as centralized communication provider. It is the standard architecture for multi-party group calls and low-latency live streaming.
One popular implementation is mediasoup, a C++-based SFU that also provides JavaScript libraries for application integration.
However, SFUs come with trade-offs. Since media forwarding is handled by centralized infrastructure, the server requires substantial network bandwidth and infrastructure resources, potentially increasing operational costs. Additionally, scaling SFU infrastructure introduces distributed systems challenges, including session orchestration, media routing across instances, load balancing, and fault tolerance.

## 24/11/2026 abstraction
Abstraction is a concept of hiding implementation details while exposing only the essential thing or a functionality to certain consumer. Its primary purpose is to reduce consumer cognitive load by hiding information that isn't relevant at a particular level of interaction.
For example, suppose a server provides an API that return a detailed user information. Normally, server provides a simple standarized interface for user to use like /v1/user and give a response example. With this, despite the intricate details of how it works, like the detailed background proccess like an auth check and query to database. In this case, client don't need the detail, it only need the user information. Abstraction in this case is the endpoint, known as REST API.
Another simpler example of abstraction is a car gas. Imagine being a driver. We don't need to know the internal mechanics of an engine to drive a car. The pedals is the interface for driver to make it easier for them.
However, introducing abstraction is not always a beneficial. In software engineering, the more abstraction layer we introduce, the more indirection layer it added, adding unecessary complexity. Why would we need to wrap/abstract thing that already be a standard, known by many people? It can become counterproductive.
Another problem called "leaky abstraction", an abstraction that fails to hide its underlying implementation details, forcing consumers to understand those details anyway.
Ultimately, the goal is not to introduce as many as abstraction layers as possible, but to know whether the abstraction is needed to provide meaningful value.

## 25/11/2026 quorum
Quorum is a concept in distributed system, as the minimum number of nodes requires to receive some operation, before considered successful.
It is commonly used in systems that maintain multiple replicas of the same data.
Consider a distributed DB with 3 replica, where each replica acts as a read-write node, lets call it A, B, C, with 2 quorum node. Some client updating something in DB A, it will not immidiately persist in the system. A need to propagate the updates to at least 1 node so that it will considered as successful write.
This helps ensure that subsequent reads can obtain sufficiently consistent data, depending on the replication protocol and read/write quorum configuration.

## 26/11/2026 rate limiter
Rate limiter is a software mechanism to limit the number of requests allowed in a certain period of time.
In software, particularly internet-facing services, excessive requests, whether an intentional or unintentional, are a common occurrence. For example, a client might repeatedly update a same resource, or an attacker, attempting to flooding the service with a request, with intetion to overloads the service so that service degraded or ignores legitimate user (often called denial of service (DoS)).
A rate limiter acts as a safeguard by controlling resource consumption and helping distribute capacity faily among consumers. It also protect services and their downstream service from being overloaded, potentially preventing cascading failures.
A rate limiter has two important concepts: the rate-limit key and rate-limit algorith.
Rate limit key determines which requests share the same limit. For example, rate-limit key can distributed across a range of IP, API key, or custom user id.
Rate limit algorithm determines how the rate-limit capacity are counted or refreshed. This is important, because we dont want legitimate user have to wait too long, at the same time need to balance not to make a big capacity so that it pointless to have in the first place. Popular algorithm includes Token bucket, fixed window, and sliding window.
In practice, rate limiters often use in-memory storage for fast access. In distributed systems, shared storage such as Redis often used for battle-tested to make a distributed rate limiter.


## 27/11/2026 WAL
Write ahead log is a database strategy to ensure data durability and recoverability, by creating an immutable log before applying the actual database operation.
Why not just keep track of snapshot of data, and store it somewhere else?
	-> you can, but updating snapshot every operation? that will be computationally expensive
WAL take the simpler solution. Before applying an operation, it will write a log for an intended operation, then commit. So it will be an append only sequences. When data recovery is needed, the database can restore a previous snapshot or backup and replay the relevant log records to reconstruct the expected database state.
Additionally, WAL can serve as a fundation for database replication. Replicas can consume the log records synchronously from primary database, maintaining an ordered sequences of update.
A common example is PostgreSQL, which uses WAL internally to support crash recovery, database backups, point-in-time recovery, and physical replication.

## 28/11/2026 DB pinning
Database pinning is a DB routing strategy by creating a key value pair of client and database. This is knownly used for DB migration, when it requires zero downtime upon migration and data consistency are necessary.
Commonly, DB migration is using a concept called CDC (change data capture). It works by asynchronously propagate changes to replicas. This is a good option if a downtime is acceptable, meaning no writes operation during migration. For zero downtime requirements for a system like global service, its not very optimal because once the DB is routed to migration DB, the changes from source might not have been reflected, causing data inconsistency, matters a lot for high consistent system like payments and financial.
DB pinning conceptually works like a proxy. Before DB client connects, it will ask to a centralized service in advance before actually connecting. The centralized service as a manager to decide the DB client source of truth, based on various factors, e.g. feature flag. Then it will make a long lived key value that can be reused so the same client should expect a consistent DB. The TTL is dynamically adjusted based on the replication lag from a metrics. Source and migration DB will do a bidirectional asynchronous replication.
This way, DB migration can be done safely with gradually ramp increasing feature flag.

References: https://www.linkedin.com/blog/engineering/infrastructure/the-database-pin-zero-downtime-database-migrations-with-strong-read-after-write-consistency


## 29/11/2026 triage
Triage is a process of prioritizing task based on urgency, severity, and impact. In software engineering, triage is commonly used to prioritize issue, particularly when dealing with critical bugs, security vulnerability, and production issue.
Rather than randomly trying everything, triage will is resource and physiological management for engineer. In software, ability to thinking clearly in a difficult situation matters a lot, because even doing nothing might possibly a better solution than running around like a headless chicken, worsening the problem. Triage manage this on a team level, where any issue is handled flawlessly by for example, defining step by step of the issue. E.g. problem statement, root cause analysis, validation, and then solution.
Triage comes from french word "trier", means sorting. It is used mostly in medical doctor, but it often adopted in software with high severity issue, like security, outage, or any issue possibly causing a cascading failures.

## 30/11/2026 Routing
Routing is a process of determining a where a resource or packet should be forwarded based on predefined rules, condition, and destination information.
In software, routing is commonly used to forward a request to appropriate source.
For example, API gateway that responsible to route an endpoint to a service, like '/user' and '/payment' to its corresponding service.
Routing is closely related to load balancing, but they're slightly different. Load balancing is a routing, but the primary goal is to distribute the load.

## 01/12/2026 coherence
Coherence refer to how well multiple ideas or elements connect with each other.
For example, coherence writings. It means a writing that is well-structured and easy to follow. Every sentences are smoothly connected to each other, relevance to each other.

## 02/12/2026 gentrification
Gentrification is the effect of sudden modernization of a certain area. Its a form of reaction, in many things, such as economy, cultural, and social that shifting relatively significant from current condition.
For example, an area of planned important project, like an MRT station, or new country capital which projected to be economically thriving. Those sudden development/modernization will make the area getting more demands, means more expensive, and affecting the locals. 
Gentrification is not always a good thing. There might be a negative effect, like shifting of consumerism in certain area.

### chatgpt 
Gentrification is the transformation of a traditionally lower-income neighborhood through investment and the influx of wealthier residents, often resulting in rising property prices and the displacement of existing communities.

## 03/12/2026 cascade
Cascade is a sequence of interconnected events that triggers or contributes to another, similar to a chain of falling dominoes.
For example, cascading failure in distributed system, means a failure from upstream and affecting to whole downstream service that depends on the upstream. Those effects dont stop until it reach the lowest downstream. 
In engineering, there's a lot of interconnecting parts that depends on each other. A failure in one components might propagate to other components, triggering a chain reaction.
For example, a failure in hardware might cause a database that running in those hardware stopped. Then a service rely on that database might crashed, then other service that using those service also crashed, and so on.
Common approach to preventing a cascading failures is to introduce mechanisms that limit the propagation of failures, such as circuit breaker.
When upstream service identified some problem, it will stop there, so it doesnt affecting services relying on them.

## 08/12/2026 ci/cd
ci/cd (continuous integration/continuous delivery) is software engineering term for a process/framework that enables automated deployment for each development cycle.
It enables seamless delivery of a feature, so that developer do not need to think about the deployment every once in a while, doing chores of such repetitive tasks.
ci/cd involves a defined workflow, in form of script.
For example, github actions. In github action, we are able to create a automated deployment based on multiple source. For instance, for every PR creation, or merge to a certain branch, it will trigger a worker to deploy the source code. The deployment itself is predefined as a ci/cd workflow, commonly involves building phase, unpacking, containerization, and testing.
The goal is to make software integration and delivery more consistent, repeatable, and reliable.

## 09/12/2026 hot-key issue
A hot-key issue is one of challenge in distributed systems where a particular key receives disproportionately high traffic, causing an uneven load distribution accross partition.
For example, suppose a social media service, partitioned the data by whether it is a odd id or even number id. Somehow, there is an most requested user, like celebrity that frequently accessed, located in odd partition. Odd partition will receive a high load for that.
A common solution to this is by introduce caching, or replicating hot data. 

## 12/12/2026 throughput
Throughput is the rate of data being able to be processed in a certain amount of time. for example, 100qps, mean 100 query are able to processed per second. Higher throughput is always better, because in a queueing system, more throughput means less queueing data, in other word, lower latency. Generally, throughput  increased when a system can complete a task faster.
For example, suppose a single worker that is able to process 50 requests per second. It hides behind an API gateway. With a single worker, it means API gateway throughput is 50rps. With horizontal scaling, like for instance scale up the worker to 3, with the traffic are equally distributed, the API throughput will be third of that, which is 150 rps. But, it doesnt just a worker alone, the API gateway as the proxy will need to route those requests at the same rate, otherwise it will become a bottleneck, making the scaling less effective.

## 21/12/2026 backward compatibility
Backward compatibility is a software practice to ensure software update does not causing a failure to an old or existing feature/functionality. This is a good practice to consider to ensure no downstream/consumer of service are affected by updated features.
The most common example is Rest API versioning. Suppose we have an existing user endpoint/api, named /v1/users that having an existing service that depends on that API. At some point, there are new requirements that required structural changes of data. For the system to be considered as backward compatibel is when new requirement arise, but it doesnt affecting existing functionality. In this case, we can introduce endpoint named '/v2/users'. The new requirements are reached but v1 is still functioning.
At the same time, we need to be careful with too many versioning, as it will adds more complexity. In practice, this can be encouraged by a warning to an old system, like an announcement to tell downstream users something like "we are going to migrate the API, please use /v2 by X", with X as deadline for the downstream for API migration.




## backlogs
- replication lag
- read-after-write consistency
- monotonic reads -> consistent hashing or other similar consistent routing strat
- version vectors
- crdt
- partitioning
- jwt
- fan-out

## Footnotes
- This is my personal diary. Not a references.
- Goals:
	- As non-native english speaker, i want to train my english with writings. I believe articulate my mind through writing can help with english skills.
	- As an engineer, i want to understand something comprehendly, and based on [A], You need to write to effectively understand anything.
	- Writing is a skill, need to train. It takes time though.
- I want to keep this out of AI generated writings. Purely from my mind. LLM will help and strictly mentioned (acknowledged)
- Not necessarily tech related stuff

