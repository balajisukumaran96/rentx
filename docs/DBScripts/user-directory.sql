
DROP TABLE IF EXISTS `user`;

CREATE TABLE `user` (
  `id` int NOT NULL AUTO_INCREMENT,
  `first_name` varchar(45) DEFAULT NULL,
  `last_name` varchar(45) DEFAULT NULL,
  `email` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=latin1;

--
-- Data for table `employee`
--

INSERT INTO `user` VALUES 
	(1,'User','One','user1@example.com'),
	(2,'User','Two','user2@example.com'),
	(3,'User','Three','user3@example.com'),
	(4,'User','Four','user4@example.com'),
	(5,'User','Five','user5@example.com');

