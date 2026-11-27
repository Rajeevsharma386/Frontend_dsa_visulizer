-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 26, 2026 at 04:23 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `projectdsa`
--

-- --------------------------------------------------------

--
-- Table structure for table `algorithms`
--

CREATE TABLE `algorithms` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `slug` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `category` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `time_complexity` varchar(255) NOT NULL,
  `space_complexity` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `algorithms`
--

INSERT INTO `algorithms` (`id`, `slug`, `name`, `category`, `description`, `time_complexity`, `space_complexity`, `created_at`, `updated_at`) VALUES
(1, 'bubble-sort', 'Bubble Sort', 'Sorting', 'Repeatedly compare adjacent values and swap them when out of order.', 'O(n²)', 'O(1)', '2026-10-25 10:14:23', '2026-10-25 10:14:23'),
(2, 'linear-search', 'Linear Search', 'Searching', 'Check each item in sequence until the target is found.', 'O(n)', 'O(1)', '2026-10-25 10:14:23', '2026-10-25 10:14:23'),
(3, 'binary-search', 'Binary Search', 'Searching', 'Repeatedly halve a sorted search range to find a target.', 'O(log n)', 'O(1)', '2026-10-25 10:14:23', '2026-10-25 10:14:23'),
(4, 'binary-search-tree', 'Binary Search Tree', 'Trees', 'Store values in ordered nodes with smaller values to the left and larger values to the right.', 'O(log n) average', 'O(n)', '2026-10-25 10:14:23', '2026-10-25 10:14:23'),
(5, 'breadth-first-search', 'Breadth-First Search', 'Graphs', 'Visit graph nodes level by level using a queue.', 'O(V + E)', 'O(V)', '2026-10-25 10:14:23', '2026-10-25 10:14:23'),
(6, 'depth-first-search', 'Depth-First Search', 'Graphs', 'Explore a path deeply before backtracking.', 'O(V + E)', 'O(V)', '2026-10-25 10:14:23', '2026-10-25 10:14:23'),
(7, 'dijkstra', 'Dijkstra\'s Algorithm', 'Graphs', 'Find shortest paths in a graph with non-negative edge weights.', 'O((V + E) log V)', 'O(V)', '2026-10-25 10:14:23', '2026-10-25 10:14:23'),
(8, 'selection-sort', 'Selection Sort', 'Sorting', 'Repeatedly select the smallest remaining value.', 'O(n²)', 'O(1)', '2026-10-25 10:14:23', '2026-10-25 10:14:23'),
(9, 'insertion-sort', 'Insertion Sort', 'Sorting', 'Insert each value into its correct position in the sorted portion.', 'O(n²)', 'O(1)', '2026-10-25 10:14:23', '2026-10-25 10:14:23'),
(10, 'merge-sort', 'Merge Sort', 'Sorting', 'Divide the list into halves, sort them and merge them.', 'O(n log n)', 'O(n)', '2026-10-25 10:14:23', '2026-10-25 10:14:23'),
(11, 'quick-sort', 'Quick Sort', 'Sorting', 'Partition around a pivot and sort each partition.', 'O(n log n) average', 'O(log n) average', '2026-10-25 10:14:23', '2026-10-25 10:14:23'),
(12, 'heap-sort', 'Heap Sort', 'Sorting', 'Use a heap to repeatedly extract the next ordered value.', 'O(n log n)', 'O(1)', '2026-10-25 10:14:23', '2026-10-25 10:14:23');

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '2026_01_01_000001_create_algorithms_table', 1),
(2, '2026_01_01_000002_create_user_progress_table', 1),
(3, '2026_01_01_000003_create_saved_visualizations_table', 1);

-- --------------------------------------------------------

--
-- Table structure for table `saved_visualizations`
--

CREATE TABLE `saved_visualizations` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL DEFAULT 1,
  `type` varchar(20) NOT NULL,
  `name` varchar(120) NOT NULL,
  `data` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`data`)),
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `saved_visualizations`
--

INSERT INTO `saved_visualizations` (`id`, `user_id`, `type`, `name`, `data`, `created_at`, `updated_at`) VALUES
(1, 1, 'tree', 'Tree 10/25/2026, 9:39:06 PM', '{\"items\":[50,30,70,20,40,60,80]}', '2026-10-25 10:39:10', '2026-10-25 10:39:10'),
(2, 1, 'tree', 'Tree 10/25/2026, 9:40:27 PM', '{\"items\":[20,40,50,60,70,80]}', '2026-10-25 10:40:28', '2026-10-25 10:40:28'),
(3, 1, 'graph', 'Graph 10/25/2026, 10:10:41 PM', '{\"vertices\":[{\"id\":\"A\",\"x\":55,\"y\":55},{\"id\":\"B\",\"x\":205,\"y\":30},{\"id\":\"C\",\"x\":355,\"y\":55},{\"id\":\"D\",\"x\":100,\"y\":180},{\"id\":\"E\",\"x\":300,\"y\":180},{\"id\":\"F\",\"x\":327.3588240162114,\"y\":71.00102072396433}],\"edges\":[{\"a\":\"A\",\"b\":\"B\",\"w\":4},{\"a\":\"B\",\"b\":\"C\",\"w\":3},{\"a\":\"A\",\"b\":\"D\",\"w\":2},{\"a\":\"B\",\"b\":\"D\",\"w\":1},{\"a\":\"B\",\"b\":\"E\",\"w\":5},{\"a\":\"C\",\"b\":\"E\",\"w\":2},{\"a\":\"D\",\"b\":\"E\",\"w\":4}]}', '2026-10-25 11:10:42', '2026-10-25 11:10:42'),
(4, 1, 'graph', 'Graph 10/25/2026, 10:26:44 PM', '{\"vertices\":[{\"id\":\"A\",\"x\":55,\"y\":55},{\"id\":\"B\",\"x\":205,\"y\":30},{\"id\":\"C\",\"x\":355,\"y\":55},{\"id\":\"D\",\"x\":100,\"y\":180},{\"id\":\"E\",\"x\":300,\"y\":180}],\"edges\":[{\"a\":\"A\",\"b\":\"B\",\"w\":7},{\"a\":\"A\",\"b\":\"C\",\"w\":7},{\"a\":\"B\",\"b\":\"C\",\"w\":7}]}', '2026-10-25 11:26:46', '2026-10-25 11:26:46');

-- --------------------------------------------------------

--
-- Table structure for table `user_progress`
--

CREATE TABLE `user_progress` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `algorithm_slug` varchar(255) NOT NULL,
  `completed` tinyint(1) NOT NULL DEFAULT 0,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `algorithms`
--
ALTER TABLE `algorithms`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `algorithms_slug_unique` (`slug`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `saved_visualizations`
--
ALTER TABLE `saved_visualizations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `saved_visualizations_user_id_index` (`user_id`);

--
-- Indexes for table `user_progress`
--
ALTER TABLE `user_progress`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `user_progress_user_id_algorithm_slug_unique` (`user_id`,`algorithm_slug`),
  ADD KEY `user_progress_algorithm_slug_foreign` (`algorithm_slug`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `algorithms`
--
ALTER TABLE `algorithms`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `saved_visualizations`
--
ALTER TABLE `saved_visualizations`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `user_progress`
--
ALTER TABLE `user_progress`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `user_progress`
--
ALTER TABLE `user_progress`
  ADD CONSTRAINT `user_progress_algorithm_slug_foreign` FOREIGN KEY (`algorithm_slug`) REFERENCES `algorithms` (`slug`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
