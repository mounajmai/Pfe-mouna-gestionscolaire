<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20250803214528 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql(<<<'SQL'
            CREATE TABLE `option` (id INT AUTO_INCREMENT NOT NULL, question_id INT NOT NULL, text VARCHAR(255) NOT NULL, is_correct TINYINT(1) NOT NULL, INDEX IDX_5A8600B01E27F6BF (question_id), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB
        SQL);
        $this->addSql(<<<'SQL'
            CREATE TABLE pdf_course (id INT AUTO_INCREMENT NOT NULL, subject_id INT NOT NULL, title VARCHAR(255) NOT NULL, filename VARCHAR(255) NOT NULL, uploaded_at DATETIME NOT NULL COMMENT '(DC2Type:datetime_immutable)', INDEX IDX_7009C33E23EDC87 (subject_id), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE `option` ADD CONSTRAINT FK_5A8600B01E27F6BF FOREIGN KEY (question_id) REFERENCES question (id)
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE pdf_course ADD CONSTRAINT FK_7009C33E23EDC87 FOREIGN KEY (subject_id) REFERENCES subject (id)
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE question ADD score INT NOT NULL, DROP type, DROP difficulty, DROP points, DROP order_index, DROP explanation, DROP question_data, DROP settings, DROP tags, DROP image_url, DROP media_files, DROP created_at, DROP updated_at, CHANGE question_text text LONGTEXT NOT NULL
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE quiz DROP FOREIGN KEY FK_A412FA92B03A8386
        SQL);
        $this->addSql(<<<'SQL'
            DROP INDEX IDX_A412FA92B03A8386 ON quiz
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE quiz DROP created_by_id, DROP description, DROP instructions, DROP status, DROP difficulty, DROP duration, DROP time_per_question, DROP total_points, DROP settings, DROP timer_settings, DROP display_settings, DROP access_settings, DROP tags, DROP image_url, DROP updated_at, DROP published_at, DROP is_active, DROP allow_retakes, DROP max_attempts, DROP shuffle_questions, DROP show_results, DROP show_correct_answers, CHANGE created_at created_at DATETIME NOT NULL COMMENT '(DC2Type:datetime_immutable)'
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE subject CHANGE class class VARCHAR(100) DEFAULT NULL, CHANGE schedule schedule VARCHAR(255) DEFAULT NULL
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE user CHANGE roles roles JSON NOT NULL, CHANGE phone phone VARCHAR(20) DEFAULT NULL, CHANGE subject subject VARCHAR(255) DEFAULT NULL, CHANGE class class VARCHAR(100) DEFAULT NULL, CHANGE date_of_birth date_of_birth DATE DEFAULT NULL
        SQL);
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql(<<<'SQL'
            ALTER TABLE `option` DROP FOREIGN KEY FK_5A8600B01E27F6BF
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE pdf_course DROP FOREIGN KEY FK_7009C33E23EDC87
        SQL);
        $this->addSql(<<<'SQL'
            DROP TABLE `option`
        SQL);
        $this->addSql(<<<'SQL'
            DROP TABLE pdf_course
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE question ADD type VARCHAR(50) NOT NULL, ADD difficulty VARCHAR(50) NOT NULL, ADD order_index INT NOT NULL, ADD explanation LONGTEXT DEFAULT NULL, ADD question_data LONGTEXT DEFAULT NULL COLLATE `utf8mb4_bin`, ADD settings LONGTEXT DEFAULT NULL COLLATE `utf8mb4_bin`, ADD tags LONGTEXT DEFAULT NULL COLLATE `utf8mb4_bin`, ADD image_url VARCHAR(255) DEFAULT 'NULL', ADD media_files LONGTEXT DEFAULT NULL COLLATE `utf8mb4_bin`, ADD created_at DATETIME NOT NULL, ADD updated_at DATETIME NOT NULL, CHANGE text question_text LONGTEXT NOT NULL, CHANGE score points INT NOT NULL
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE quiz ADD created_by_id INT NOT NULL, ADD description LONGTEXT DEFAULT NULL, ADD instructions LONGTEXT DEFAULT NULL, ADD status VARCHAR(50) NOT NULL, ADD difficulty VARCHAR(50) NOT NULL, ADD duration INT DEFAULT NULL, ADD time_per_question INT DEFAULT NULL, ADD total_points INT NOT NULL, ADD settings LONGTEXT DEFAULT NULL COLLATE `utf8mb4_bin`, ADD timer_settings LONGTEXT DEFAULT NULL COLLATE `utf8mb4_bin`, ADD display_settings LONGTEXT DEFAULT NULL COLLATE `utf8mb4_bin`, ADD access_settings LONGTEXT DEFAULT NULL COLLATE `utf8mb4_bin`, ADD tags LONGTEXT DEFAULT NULL COLLATE `utf8mb4_bin`, ADD image_url VARCHAR(255) DEFAULT 'NULL', ADD updated_at DATETIME NOT NULL, ADD published_at DATETIME DEFAULT 'NULL', ADD is_active TINYINT(1) NOT NULL, ADD allow_retakes TINYINT(1) NOT NULL, ADD max_attempts INT DEFAULT NULL, ADD shuffle_questions TINYINT(1) NOT NULL, ADD show_results TINYINT(1) NOT NULL, ADD show_correct_answers TINYINT(1) NOT NULL, CHANGE created_at created_at DATETIME NOT NULL
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE quiz ADD CONSTRAINT FK_A412FA92B03A8386 FOREIGN KEY (created_by_id) REFERENCES user (id)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_A412FA92B03A8386 ON quiz (created_by_id)
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE subject CHANGE class class VARCHAR(100) DEFAULT 'NULL', CHANGE schedule schedule VARCHAR(255) DEFAULT 'NULL'
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE `user` CHANGE roles roles LONGTEXT NOT NULL COLLATE `utf8mb4_bin`, CHANGE phone phone VARCHAR(20) DEFAULT 'NULL', CHANGE subject subject VARCHAR(255) DEFAULT 'NULL', CHANGE class class VARCHAR(100) DEFAULT 'NULL', CHANGE date_of_birth date_of_birth DATE DEFAULT 'NULL'
        SQL);
    }
}
