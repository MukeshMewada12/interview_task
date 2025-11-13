-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 13, 2025 at 01:58 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `employee`
--

-- --------------------------------------------------------

--
-- Table structure for table `user`
--

CREATE TABLE `user` (
  `id` int(20) NOT NULL,
  `employee_id` varchar(200) DEFAULT NULL,
  `role` enum('admin','hr','employee') DEFAULT 'hr',
  `password` varchar(500) DEFAULT NULL,
  `name` varchar(200) DEFAULT NULL,
  `email` varchar(200) DEFAULT NULL,
  `basic_salary` varchar(100) DEFAULT NULL,
  `allowances` varchar(200) DEFAULT NULL,
  `tax_lab` varchar(200) DEFAULT NULL,
  `deductions` varchar(200) DEFAULT NULL,
  `pf` varchar(200) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user`
--

INSERT INTO `user` (`id`, `employee_id`, `role`, `password`, `name`, `email`, `basic_salary`, `allowances`, `tax_lab`, `deductions`, `pf`, `created_at`) VALUES
(1, '1', 'employee', '$2a$10$Ya.QStTksZsl.qbgw.lLluOWTOQ.NecLf7symT2.irRO3yUBpoo8u', 'mukesh mewada', 'mukesh@gmail.com', '50000', '500', '5', NULL, '12', NULL),
(2, '2', 'hr', '$2a$10$Ya.QStTksZsl.qbgw.lLluOWTOQ.NecLf7symT2.irRO3yUBpoo8u', 'mukesh mewada2', 'mukesh2@gmail.com', '50000', '500', '5', NULL, '12', NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `user`
--
ALTER TABLE `user`
  MODIFY `id` int(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
