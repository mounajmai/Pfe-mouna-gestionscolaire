<?php

/**
 * This file has been auto-generated
 * by the Symfony Routing Component.
 */

return [
    false, // $matchHost
    [ // $staticRoutes
        '/api/login_check' => [[['_route' => 'api_login_check', '_controller' => 'App\\Controller\\AuthController::login'], null, ['POST' => 0], null, false, false, null]],
        '/api/register' => [[['_route' => 'api_register', '_controller' => 'App\\Controller\\AuthController::register'], null, ['POST' => 0], null, false, false, null]],
        '/api/me' => [[['_route' => 'api_me', '_controller' => 'App\\Controller\\AuthController::me'], null, ['GET' => 0], null, false, false, null]],
        '/api/profile' => [[['_route' => 'api_update_profile', '_controller' => 'App\\Controller\\AuthController::updateProfile'], null, ['PUT' => 0], null, false, false, null]],
        '/api/change-password' => [[['_route' => 'api_change_password', '_controller' => 'App\\Controller\\AuthController::changePassword'], null, ['PUT' => 0], null, false, false, null]],
        '/api/dashboard/stats' => [[['_route' => 'dashboard_stats', '_controller' => 'App\\Controller\\DashboardController::getStats'], null, ['GET' => 0], null, false, false, null]],
        '/api/students' => [
            [['_route' => 'api_students_list', '_controller' => 'App\\Controller\\StudentController::list'], null, ['GET' => 0], null, false, false, null],
            [['_route' => 'api_students_create', '_controller' => 'App\\Controller\\StudentController::create'], null, ['POST' => 0], null, false, false, null],
        ],
        '/api/students/stats' => [[['_route' => 'api_students_stats', '_controller' => 'App\\Controller\\StudentController::stats'], null, ['GET' => 0], null, false, false, null]],
        '/api/students/classes' => [[['_route' => 'api_students_classes', '_controller' => 'App\\Controller\\StudentController::classes'], null, ['GET' => 0], null, false, false, null]],
        '/api/subject' => [
            [['_route' => 'subject_list', '_controller' => 'App\\Controller\\SubjectController::list'], null, ['GET' => 0], null, false, false, null],
            [['_route' => 'subject_create', '_controller' => 'App\\Controller\\SubjectController::create'], null, ['POST' => 0], null, false, false, null],
        ],
        '/api/teachers' => [
            [['_route' => 'api_teachers_list', '_controller' => 'App\\Controller\\TeacherController::list'], null, ['GET' => 0], null, false, false, null],
            [['_route' => 'api_teachers_create', '_controller' => 'App\\Controller\\TeacherController::create'], null, ['POST' => 0], null, false, false, null],
        ],
        '/api/teachers/stats' => [[['_route' => 'api_teachers_stats', '_controller' => 'App\\Controller\\TeacherController::stats'], null, ['GET' => 0], null, false, false, null]],
        '/api/teachers/subjects' => [[['_route' => 'api_teachers_subjects', '_controller' => 'App\\Controller\\TeacherController::subjects'], null, ['GET' => 0], null, false, false, null]],
    ],
    [ // $regexpList
        0 => '{^(?'
                .'|/api(?'
                    .'|/(?'
                        .'|\\.well\\-known/genid/([^/]++)(*:46)'
                        .'|errors/(\\d+)(*:65)'
                        .'|validation_errors/([^/]++)(*:98)'
                    .')'
                    .'|(?:/(index)(?:\\.([^/]++))?)?(*:134)'
                    .'|/(?'
                        .'|docs(?:\\.([^/]++))?(*:165)'
                        .'|contexts/([^.]+)(?:\\.(jsonld))?(*:204)'
                        .'|validation_errors/([^/]++)(?'
                            .'|(*:241)'
                        .')'
                        .'|s(?'
                            .'|ubject(?'
                                .'|s(?'
                                    .'|/([^/\\.]++)(?:\\.([^/]++))?(*:293)'
                                    .'|(?:\\.([^/]++))?(?'
                                        .'|(*:319)'
                                    .')'
                                    .'|/([^/\\.]++)(?:\\.([^/]++))?(?'
                                        .'|(*:357)'
                                    .')'
                                .')'
                                .'|/(?'
                                    .'|(\\d+)(*:376)'
                                    .'|([^/]++)(?'
                                        .'|(*:395)'
                                        .'|/duplicate(*:413)'
                                    .')'
                                    .'|main(*:426)'
                                    .'|([^/]++)/sub\\-subjects(*:456)'
                                    .'|hierarchy(*:473)'
                                    .'|s(?'
                                        .'|tats(*:489)'
                                        .'|earch(*:502)'
                                    .')'
                                    .'|teacher/([^/]++)(*:527)'
                                    .'|advanced\\-search(*:551)'
                                .')'
                            .')'
                            .'|tudents/(\\d+)(?'
                                .'|(*:577)'
                            .')'
                        .')'
                        .'|users(?'
                            .'|/([^/\\.]++)(?:\\.([^/]++))?(*:621)'
                            .'|(?:\\.([^/]++))?(?'
                                .'|(*:647)'
                            .')'
                            .'|/([^/\\.]++)(?:\\.([^/]++))?(?'
                                .'|(*:685)'
                            .')'
                        .')'
                        .'|teachers/(\\d+)(?'
                            .'|(*:712)'
                        .')'
                    .')'
                .')'
                .'|/_error/(\\d+)(?:\\.([^/]++))?(*:751)'
            .')/?$}sDu',
    ],
    [ // $dynamicRoutes
        46 => [[['_route' => 'api_genid', '_controller' => 'api_platform.action.not_exposed', '_api_respond' => 'true'], ['id'], ['GET' => 0, 'HEAD' => 1], null, false, true, null]],
        65 => [[['_route' => 'api_errors', '_controller' => 'api_platform.action.error_page'], ['status'], ['GET' => 0, 'HEAD' => 1], null, false, true, null]],
        98 => [[['_route' => 'api_validation_errors', '_controller' => 'api_platform.action.not_exposed'], ['id'], ['GET' => 0, 'HEAD' => 1], null, false, true, null]],
        134 => [[['_route' => 'api_entrypoint', '_controller' => 'api_platform.action.entrypoint', '_format' => '', '_api_respond' => 'true', 'index' => 'index'], ['index', '_format'], ['GET' => 0, 'HEAD' => 1], null, false, true, null]],
        165 => [[['_route' => 'api_doc', '_controller' => 'api_platform.action.documentation', '_format' => '', '_api_respond' => 'true'], ['_format'], ['GET' => 0, 'HEAD' => 1], null, false, true, null]],
        204 => [[['_route' => 'api_jsonld_context', '_controller' => 'api_platform.jsonld.action.context', '_format' => 'jsonld', '_api_respond' => 'true'], ['shortName', '_format'], ['GET' => 0, 'HEAD' => 1], null, false, true, null]],
        241 => [
            [['_route' => '_api_validation_errors_problem', '_controller' => 'api_platform.action.placeholder', '_format' => null, '_stateless' => true, '_api_resource_class' => 'ApiPlatform\\Validator\\Exception\\ValidationException', '_api_operation_name' => '_api_validation_errors_problem'], ['id'], ['GET' => 0], null, false, true, null],
            [['_route' => '_api_validation_errors_hydra', '_controller' => 'api_platform.action.placeholder', '_format' => null, '_stateless' => true, '_api_resource_class' => 'ApiPlatform\\Validator\\Exception\\ValidationException', '_api_operation_name' => '_api_validation_errors_hydra'], ['id'], ['GET' => 0], null, false, true, null],
            [['_route' => '_api_validation_errors_jsonapi', '_controller' => 'api_platform.action.placeholder', '_format' => null, '_stateless' => true, '_api_resource_class' => 'ApiPlatform\\Validator\\Exception\\ValidationException', '_api_operation_name' => '_api_validation_errors_jsonapi'], ['id'], ['GET' => 0], null, false, true, null],
        ],
        293 => [[['_route' => '_api_/subjects/{id}{._format}_get', '_controller' => 'api_platform.action.placeholder', '_format' => null, '_stateless' => true, '_api_resource_class' => 'App\\Entity\\Subject', '_api_operation_name' => '_api_/subjects/{id}{._format}_get'], ['id', '_format'], ['GET' => 0], null, false, true, null]],
        319 => [
            [['_route' => '_api_/subjects{._format}_get_collection', '_controller' => 'api_platform.action.placeholder', '_format' => null, '_stateless' => true, '_api_resource_class' => 'App\\Entity\\Subject', '_api_operation_name' => '_api_/subjects{._format}_get_collection'], ['_format'], ['GET' => 0], null, false, true, null],
            [['_route' => '_api_/subjects{._format}_post', '_controller' => 'api_platform.action.placeholder', '_format' => null, '_stateless' => true, '_api_resource_class' => 'App\\Entity\\Subject', '_api_operation_name' => '_api_/subjects{._format}_post'], ['_format'], ['POST' => 0], null, false, true, null],
        ],
        357 => [
            [['_route' => '_api_/subjects/{id}{._format}_put', '_controller' => 'api_platform.action.placeholder', '_format' => null, '_stateless' => true, '_api_resource_class' => 'App\\Entity\\Subject', '_api_operation_name' => '_api_/subjects/{id}{._format}_put'], ['id', '_format'], ['PUT' => 0], null, false, true, null],
            [['_route' => '_api_/subjects/{id}{._format}_patch', '_controller' => 'api_platform.action.placeholder', '_format' => null, '_stateless' => true, '_api_resource_class' => 'App\\Entity\\Subject', '_api_operation_name' => '_api_/subjects/{id}{._format}_patch'], ['id', '_format'], ['PATCH' => 0], null, false, true, null],
            [['_route' => '_api_/subjects/{id}{._format}_delete', '_controller' => 'api_platform.action.placeholder', '_format' => null, '_stateless' => true, '_api_resource_class' => 'App\\Entity\\Subject', '_api_operation_name' => '_api_/subjects/{id}{._format}_delete'], ['id', '_format'], ['DELETE' => 0], null, false, true, null],
        ],
        376 => [[['_route' => 'subject_show', '_controller' => 'App\\Controller\\SubjectController::show'], ['id'], ['GET' => 0], null, false, true, null]],
        395 => [
            [['_route' => 'subject_update', '_controller' => 'App\\Controller\\SubjectController::update'], ['id'], ['PUT' => 0], null, false, true, null],
            [['_route' => 'subject_delete', '_controller' => 'App\\Controller\\SubjectController::delete'], ['id'], ['DELETE' => 0], null, false, true, null],
        ],
        413 => [[['_route' => 'subject_duplicate', '_controller' => 'App\\Controller\\SubjectController::duplicate'], ['id'], ['POST' => 0], null, false, false, null]],
        426 => [[['_route' => 'subject_main', '_controller' => 'App\\Controller\\SubjectController::getMainSubjects'], [], ['GET' => 0], null, false, false, null]],
        456 => [[['_route' => 'subject_sub_subjects', '_controller' => 'App\\Controller\\SubjectController::getSubSubjects'], ['id'], ['GET' => 0], null, false, false, null]],
        473 => [[['_route' => 'subject_hierarchy', '_controller' => 'App\\Controller\\SubjectController::getHierarchy'], [], ['GET' => 0], null, false, false, null]],
        489 => [[['_route' => 'subject_stats', '_controller' => 'App\\Controller\\SubjectController::stats'], [], ['GET' => 0], null, false, false, null]],
        502 => [[['_route' => 'subject_search', '_controller' => 'App\\Controller\\SubjectController::search'], [], ['GET' => 0], null, false, false, null]],
        527 => [[['_route' => 'subject_by_teacher', '_controller' => 'App\\Controller\\SubjectController::getByTeacher'], ['teacherId'], ['GET' => 0], null, false, true, null]],
        551 => [[['_route' => 'subject_advanced_search', '_controller' => 'App\\Controller\\SubjectController::advancedSearch'], [], ['GET' => 0], null, false, false, null]],
        577 => [
            [['_route' => 'api_students_show', '_controller' => 'App\\Controller\\StudentController::show'], ['id'], ['GET' => 0], null, false, true, null],
            [['_route' => 'api_students_update', '_controller' => 'App\\Controller\\StudentController::update'], ['id'], ['PUT' => 0], null, false, true, null],
            [['_route' => 'api_students_delete', '_controller' => 'App\\Controller\\StudentController::delete'], ['id'], ['DELETE' => 0], null, false, true, null],
        ],
        621 => [[['_route' => '_api_/users/{id}{._format}_get', '_controller' => 'api_platform.action.placeholder', '_format' => null, '_stateless' => true, '_api_resource_class' => 'App\\Entity\\User', '_api_operation_name' => '_api_/users/{id}{._format}_get'], ['id', '_format'], ['GET' => 0], null, false, true, null]],
        647 => [
            [['_route' => '_api_/users{._format}_get_collection', '_controller' => 'api_platform.action.placeholder', '_format' => null, '_stateless' => true, '_api_resource_class' => 'App\\Entity\\User', '_api_operation_name' => '_api_/users{._format}_get_collection'], ['_format'], ['GET' => 0], null, false, true, null],
            [['_route' => '_api_/users{._format}_post', '_controller' => 'api_platform.action.placeholder', '_format' => null, '_stateless' => true, '_api_resource_class' => 'App\\Entity\\User', '_api_operation_name' => '_api_/users{._format}_post'], ['_format'], ['POST' => 0], null, false, true, null],
        ],
        685 => [
            [['_route' => '_api_/users/{id}{._format}_put', '_controller' => 'api_platform.action.placeholder', '_format' => null, '_stateless' => true, '_api_resource_class' => 'App\\Entity\\User', '_api_operation_name' => '_api_/users/{id}{._format}_put'], ['id', '_format'], ['PUT' => 0], null, false, true, null],
            [['_route' => '_api_/users/{id}{._format}_patch', '_controller' => 'api_platform.action.placeholder', '_format' => null, '_stateless' => true, '_api_resource_class' => 'App\\Entity\\User', '_api_operation_name' => '_api_/users/{id}{._format}_patch'], ['id', '_format'], ['PATCH' => 0], null, false, true, null],
            [['_route' => '_api_/users/{id}{._format}_delete', '_controller' => 'api_platform.action.placeholder', '_format' => null, '_stateless' => true, '_api_resource_class' => 'App\\Entity\\User', '_api_operation_name' => '_api_/users/{id}{._format}_delete'], ['id', '_format'], ['DELETE' => 0], null, false, true, null],
        ],
        712 => [
            [['_route' => 'api_teachers_show', '_controller' => 'App\\Controller\\TeacherController::show'], ['id'], ['GET' => 0], null, false, true, null],
            [['_route' => 'api_teachers_update', '_controller' => 'App\\Controller\\TeacherController::update'], ['id'], ['PUT' => 0], null, false, true, null],
            [['_route' => 'api_teachers_delete', '_controller' => 'App\\Controller\\TeacherController::delete'], ['id'], ['DELETE' => 0], null, false, true, null],
        ],
        751 => [
            [['_route' => '_preview_error', '_controller' => 'error_controller::preview', '_format' => 'html'], ['code', '_format'], null, null, false, true, null],
            [null, null, null, null, false, false, 0],
        ],
    ],
    null, // $checkCondition
];
